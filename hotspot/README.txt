KB OPEN SOURCE - HOTSPOT LOGIN PAGES FOR MIKROTIK
=================================================

WHAT'S IN THIS FOLDER
  login.html     The page customers see first: voucher login + packages
  alogin.html    Shown for 2 seconds after a successful login
  status.html    "You're connected" page: time left, data used, log out
  logout.html    Shown after logging out
  error.html     Shown if the router has a problem
  redirect.html, rlogin.html   Small pages the router needs for redirects
  config.js      YOUR SETTINGS - name, support number, packages, buy link
  style.css      Colours and layout
  portal.js, md5.js   Code the pages need (no need to edit)

All files work offline: no internet is needed before the customer logs in.


STEP 1 - EDIT YOUR SETTINGS (config.js)
  Open config.js in any text editor (Notepad is fine) and change:
    supportPhone     your support number
    voucherPassword  'same' if a voucher's password is the same as its code
                     (normal for most voucher systems), 'blank' if there is none
    buyUrl           your online payment page, or leave '' for now
    packages         names and prices shown on the login page
  Colours: change --accent near the top of style.css.


STEP 2 - BACK UP YOUR CURRENT PAGES
  Before changing anything (especially if a billing provider manages your
  router and installed its own login pages):
    a. In Winbox go to IP > Hotspot > Server Profiles, open your profile and
       write down the "HTML Directory" (often "hotspot" or "flash/hotspot").
    b. In Files, drag that folder to your computer to keep a copy.
  If anything goes wrong, set the HTML Directory back to that folder.


STEP 3 - UPLOAD THESE FILES
  a. In Winbox open Files.
  b. Create a new folder called kb-hotspot (on devices with flash storage,
     put it inside "flash": flash/kb-hotspot).
  c. Drag ALL the files from this folder into kb-hotspot.


STEP 4 - SWITCH THE HOTSPOT TO THE NEW PAGES
  a. IP > Hotspot > Server Profiles > open your profile.
  b. Set HTML Directory to kb-hotspot (or flash/kb-hotspot).
  c. On the Login tab, make sure "HTTP CHAP" is ticked. Also tick "HTTP PAP"
     if you want the KB Open Source mobile app to log people in.
  d. Click OK.
  Or in the Terminal (change "your-profile" to your profile name):
    /ip hotspot profile set [find name="your-profile"] html-directory=flash/kb-hotspot


STEP 5 - TEST
  Connect a phone to the WiFi. The KB Open Source page should open.
  Type a real unused voucher code and tap Connect.
    - Works: you see "You're connected".
    - "invalid username or password": try voucherPassword: 'blank' in
      config.js, upload it again and retry.


ONLINE PAYMENTS (OPTIONAL)
  When you have a payment page, put its link in buyUrl and add its website
  to the walled garden so customers can open it before logging in:
    /ip hotspot walled-garden add dst-host=pay.example.com
  (use your payment site's real address)


USING A HOTSPOT BILLING PROVIDER (RADIUS)
  - If vouchers are checked by a billing provider through RADIUS, they keep
    working with these pages: the router still asks RADIUS to check each code.
  - A provider's own online checkout is usually part of ITS login pages. With
    these pages, the Buy buttons use buyUrl instead.
  - Installing the provider's template again may switch the router back to
    its pages. Check with your provider that custom pages are allowed.


LICENSE
  MIT - free to use, change and share. See LICENSE in the main folder.
