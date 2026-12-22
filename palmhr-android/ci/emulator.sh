#!/bin/bash
# Avvia un emulatore Android con il Bluetooth virtuale (netsim) e ci esegue la prova. Strumenti: SDK ufficiale già presente sul server di compilazione.
set -e
PART="${PART:-completa}"; [ "$PART" = completa ] && TR=android-netsim || TR=nessuno
OUT="$RUNNER_TEMP/out"; mkdir -p "$OUT"
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
export ANDROID_AVD_HOME="$RUNNER_TEMP/avd"; mkdir -p "$ANDROID_AVD_HOME"
export XDG_RUNTIME_DIR="$RUNNER_TEMP/xdg"; mkdir -p "$XDG_RUNTIME_DIR"; chmod 700 "$XDG_RUNTIME_DIR"
echo 'KERNEL=="kvm", GROUP="kvm", MODE="0666", OPTIONS+="static_node=kvm"' | sudo tee /etc/udev/rules.d/99-kvm.rules >/dev/null
sudo udevadm control --reload-rules; sudo udevadm trigger --name-match=kvm
sudo apt-get update -qq >/dev/null; sudo apt-get install -y -qq libpulse0 libgl1 libegl1 libnss3 libxcomposite1 libxcursor1 libxi6 libxtst6 libasound2t64 libxkbcommon0 libxdamage1 >/dev/null
IMG="system-images;android-$API;google_apis;x86_64"
yes 2>/dev/null | sdkmanager --licenses >/dev/null || true
sdkmanager --install emulator platform-tools "$IMG" >/dev/null
echo no | avdmanager create avd -n prova -k "$IMG" -d pixel_6 --force
emulator -version | head -1; emulator -accel-check || true
emulator -avd prova -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect $([ "$TR" = nessuno ] || echo "-packet-streamer-endpoint default") -memory 4096 -cores 3 >"$OUT/emulator.txt" 2>&1 &
sleep 8; kill -0 $! || { cat "$OUT/emulator.txt"; exit 1; }
timeout 300 adb wait-for-device
timeout 300 bash -c 'until [ "$(adb shell getprop sys.boot_completed | tr -d "\r")" = 1 ]; do sleep 3; done'
adb shell settings put global window_animation_scale 0; adb shell settings put global transition_animation_scale 0
adb shell settings put secure navigation_mode 2 || true; adb shell svc bluetooth enable || true; adb logcat -G 8M
sleep 12; find / -name 'netsim*.ini' 2>/dev/null | head; cat "$XDG_RUNTIME_DIR"/netsim*.ini 2>/dev/null || true
python3 -m venv "$RUNNER_TEMP/py"; "$RUNNER_TEMP/py/bin/pip" install -q bumble==0.0.236 websocket-client==1.8.0 grpcio protobuf
cd palmhr-android/ci && timeout 1200 "$RUNNER_TEMP/py/bin/python" e2e.py ../../apk/app-debug.apk "$TR" "$OUT" "$PART"
