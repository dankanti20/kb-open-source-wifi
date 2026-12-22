# KB Open Source - mobile app

An Android and iPhone app for your WiFi customers. It uses the same look as
your captive portal and works with the KB Open Source hotspot pages.

## What it does
- **Connect**: type a voucher code and log in to the hotspot, no browser needed.
- **Connected**: time left, data used, voucher, IP; refresh and log out.
- **Buy**: pick a package. Opens your payment page when you set `buyUrl`;
  until then it tells customers to buy from an agent or call you.
- **Settings**: hotspot address and voucher password type.

The app only works on phones connected to your hotspot WiFi, and the router
must use the KB Open Source hotspot pages (they contain the data the app reads).

## Change your details
Edit `src/config.ts`:
- `supportPhone`, `buyUrl`, `packages`
- `defaultHotspotUrl`: your hotspot's IP (IP > Hotspot > Servers > the
  hotspot's address, e.g. `http://10.5.50.1`) or its DNS name
- Colours are in the `colors` block at the bottom.

## Try it on your phone (no build needed)
1. Install Node.js (https://nodejs.org) on your computer.
2. In this folder run: `npm install` then `npx expo start`
3. Install **Expo Go** from the Play Store / App Store and scan the QR code.

## Make an installable Android app (APK)
1. Create a free account at https://expo.dev
2. In this folder run:
   ```
   npm install
   npx eas-cli@latest login
   npx eas-cli@latest build -p android --profile preview
   ```
3. When it finishes you get a download link for the `.apk`. Send it to
   customers or install it yourself.
4. For the Google Play Store use `--profile production` (needs a Google Play
   developer account).

## If the app can't connect
- Make sure the phone is on your hotspot WiFi.
- Use the router's IP address in Settings instead of a name.
- Some Android phones send app traffic over mobile data when the WiFi has
  no internet yet. Turning mobile data off while logging in fixes this.
- Tick **HTTP PAP** and **HTTP CHAP** in the hotspot server profile
  (IP > Hotspot > Server Profiles > Login).
