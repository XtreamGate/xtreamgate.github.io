# XtreamGate setup cards

Source of [xtreamgate.github.io](https://xtreamgate.github.io), the official setup cards of [XtreamGate](https://xtreamgate.com), formerly XtreamCube.

- One page per device: [Samsung and LG](https://xtreamgate.github.io/samsung-lg/), [Fire TV](https://xtreamgate.github.io/fire-tv/), [Android TV](https://xtreamgate.github.io/android-tv/), [Apple](https://xtreamgate.github.io/apple/), [Windows and Mac](https://xtreamgate.github.io/computer/), [MAG and Enigma2](https://xtreamgate.github.io/mag-enigma2/), [Roku](https://xtreamgate.github.io/roku/)
- [Login card](https://xtreamgate.github.io/login-card/) (`assets/login-card.js`): splits a server, a username and a password into single characters, names the ones that look alike and finds hidden spaces
- [Trial planner](https://xtreamgate.github.io/trial-planner/) (`assets/planner.js`): turns a start time into a 24-hour plan and a calendar reminder

Both tools are plain JavaScript without dependencies. Their pages carry a content policy with `connect-src 'none'`, so the browser refuses any request for data.

Found a menu that changed? Open an issue with the device, the player and what you see. Never include a username, a password or an M3U link.
