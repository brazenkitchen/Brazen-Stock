# Brazen stock check

Phone app for Brazen's daily stock check. Staff tick OK, Low or Out, and the app builds the WhatsApp order. Everyone on shift shares one live check, which resets at 4am.

- The app is a static site, hosted on GitHub Pages.
- Shared data is kept in the "Brazen Stock App data" Google Sheet through the Apps Script in `apps-script/Code.gs`.
- `config.js` holds the Apps Script web app URL.
