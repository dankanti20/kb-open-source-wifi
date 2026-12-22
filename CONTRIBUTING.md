# Contributing to KB Open Source WiFi

Thanks for helping! Every contribution counts: code, design, docs, translations,
bug reports and testing on real routers.

## Ways to help

- **Report a bug**: open an issue with the *Bug report* template. Say which
  RouterOS version and router model you use.
- **Suggest a feature**: open an issue with the *Feature request* template.
- **Translate**: copy the text in `hotspot/*.html` and `mobile-app/src/screens/*`
  into your language and open a pull request.
- **Test**: try the portal on your router and tell us what worked.

## Making a change

1. Fork the repository and create a branch: `git checkout -b my-change`
2. Make your change (see the notes below).
3. Run the checks:
   ```bash
   cd mobile-app && npm install && npm run typecheck && cd ..
   node --test "tests/*.test.js"
   ```
4. Commit with a clear message, push, and open a pull request.
5. Fill in the pull request template. A maintainer will review it.

## Notes for the captive portal (`hotspot/`)

- RouterOS replaces `$(name)` with its own values in `.html` files. **Never write
  a dollar sign followed by `(` in JavaScript** inside these pages.
- Pages must work **without internet**: no CDNs, web fonts or external images.
- Keep `window.KB_LOGIN` and `window.KB_STATUS` in `login.html`,
  `status.html` and `logout.html`; the mobile app reads them.
- Keep it light: many customers use low-end phones.

## Notes for the mobile app (`mobile-app/`)

- Built with Expo. Add packages with `npx expo install <package>` so versions
  match the Expo SDK.
- Settings live in `src/config.ts`; colours are shared with `hotspot/style.css`.
- Router logic is in `src/hotspot.ts` and is covered by `tests/router.test.js`.

## Style

- Plain, friendly wording on screens: short sentences, no jargon.
- Buttons and tap targets at least 44 px tall.
- Text contrast at least 4.5:1.

## License of contributions

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE), the same as the rest of the project.
