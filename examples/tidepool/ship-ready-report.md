# Ship-ready check: Tidepool 1.0, build 1

## P0
- Alert fires for a window that has already started when the app was killed and relaunched late. Where: alert scheduling. Fix: on launch, cancel and reschedule every pending alert from the fresh forecast.
- The disclaimer "a guide, not a lifeguard" is missing inside the app; only the store page has it. Where: beach screen. Fix: one caption line under the strip.

## P1
- Very long beach names in Portuguese wrap to three lines at the largest Dynamic Type size. Where: beach picker. Fix: allow two lines, then truncate the middle.
- With notifications denied, the "Alert me" button does nothing. Where: beach screen. Fix: open the app's page in Settings with one line saying why.

## P2
- The skeleton strip flickers on fast connections. Where: beach screen. Fix: show it only after 300 ms.
