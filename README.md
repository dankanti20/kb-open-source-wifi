# KB Open Source WiFi

**Free, open-source captive portal and mobile app for MikroTik hotspots.**
Voucher login, package list, "connected" status page and a matching Android/iPhone app,
all in one clean design. MIT licensed: free to use, change, download and distribute.

Made in Nigeria for small WiFi businesses everywhere. Contributions are very welcome!

<p>
  <img src="docs/screenshots/portal-login.png" alt="Captive portal login page with voucher field and package list" width="240">
  <img src="docs/screenshots/portal-connected.png" alt="Captive portal connected page showing time remaining" width="240">
  <img src="docs/screenshots/app-connected.png" alt="Mobile app connected screen" width="240">
</p>

## What's inside

| Folder | What it is |
| --- | --- |
| [`hotspot/`](hotspot/) | Captive portal pages for MikroTik RouterOS hotspots (login, status, logout, error). Plain HTML/CSS/JS, works offline, one settings file. |
| [`mobile-app/`](mobile-app/) | Customer app built with Expo / React Native. Log in with a voucher, see time left, log out, buy packages. |
| [`tests/`](tests/) | Automated tests: CHAP/MD5 login and a simulated MikroTik router. |
| [`docs/`](docs/) | Screenshots and documentation. |

## Features

- Voucher login with **CHAP** (hashed password) or **PAP**
- Works with local hotspot users **and RADIUS** voucher systems
- Package list with prices, a "Popular" tag and a configurable buy link
- "You're connected" page with time left, data used and log out
- No internet or external fonts needed before login
- Mobile app that reads the same pages: no extra server required
- Change name, colours, prices and support number in **one file**

## Quick start: captive portal

1. Download this repository (**Code → Download ZIP**) and open the `hotspot` folder.
2. Edit `hotspot/config.js`: brand name, support phone, packages, buy link.
3. Back up your current hotspot pages, then upload the `hotspot` files to your
   router (Winbox → Files) into a folder such as `flash/kb-hotspot`.
4. Point your hotspot profile at it:
   ```
   /ip hotspot profile set [find name="your-profile"] html-directory=flash/kb-hotspot
   ```
5. Connect a phone to the WiFi and log in with a voucher.

Full steps: [`hotspot/README.txt`](hotspot/README.txt).

## Quick start: mobile app

```bash
cd mobile-app
npm install
npx expo start        # scan the QR code with the Expo Go app
```

Build an Android APK with a free [Expo](https://expo.dev) account:

```bash
npx eas-cli@latest build -p android --profile preview
```

Details: [`mobile-app/README.md`](mobile-app/README.md).

## Screenshots

| Portal | App |
| --- | --- |
| <img src="docs/screenshots/portal-error.png" alt="Portal login showing an invalid voucher error" width="260"> | <img src="docs/screenshots/app-home.png" alt="App home screen with voucher field and packages" width="260"> |
| <img src="docs/screenshots/portal-connected.png" alt="Portal connected page" width="260"> | <img src="docs/screenshots/app-buy.png" alt="App buy screen with plan picker" width="260"> |

## How the app talks to the router

The portal pages include two small data blocks, `window.KB_LOGIN` and
`window.KB_STATUS`, filled in by RouterOS. The app opens `/login`, reads the
CHAP values, sends the voucher, then reads `/status`. No API or extra server is
needed. If you change the pages, keep those blocks.

## Contributing

We'd love your help: bug reports, translations (Hausa, Yoruba, Igbo, French…),
new themes, payment gateway integrations, docs and testing on real routers.

- Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started
- Look for issues labelled **good first issue**
- Please follow our [Code of Conduct](CODE_OF_CONDUCT.md)

## Roadmap ideas

- [ ] Translations / language switcher
- [ ] Dark theme
- [ ] Online payment integrations (Paystack, Flutterwave, mobile money)
- [ ] Admin app for hotspot owners
- [ ] One-click installer script for RouterOS

## License

[MIT](LICENSE). Use it for free, in personal or commercial projects. You can
copy, change and share it; just keep the license notice.

MikroTik and RouterOS are trademarks of MikroTik. This project is independent
and not affiliated with MikroTik or any hotspot billing provider.
