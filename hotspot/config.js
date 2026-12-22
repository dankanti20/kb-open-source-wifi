/* =========================================================
   KB Open Source - portal settings. Edit this file only.
   ========================================================= */
window.KB_CONFIG = {
  brandName: 'KB Open Source',
  tagline: 'Fast, unlimited internet \u00b7 10 Mbps',

  // Shown in the footer of every page. Put your real number here.
  supportPhone: '[YOUR SUPPORT NUMBER]',

  // How your vouchers log in:
  //   'same'  = password is the same as the voucher code (most voucher systems)
  //   'blank' = no password, code only
  voucherPassword: 'same',

  // Where the "Buy" buttons go. Leave empty ('') until you have an online
  // payment page; customers will then be told to buy from an agent or call you.
  // You can use {package} in the link, e.g. 'https://pay.example.com/?plan={package}'
  // Remember to add this site to the hotspot walled garden.
  buyUrl: '',

  packages: [
    { id: '2h',  name: '2 Hours',  detail: 'Unlimited \u00b7 2 hours',  price: '\u20a6200' },
    { id: '15h', name: '15 Hours', detail: 'Unlimited \u00b7 15 hours', price: '\u20a6500' },
    { id: '3d',  name: '3 Days',   detail: 'Unlimited \u00b7 75 hours', price: '\u20a61,200', popular: true },
    { id: '1w',  name: '1 Week',   detail: 'Unlimited \u00b7 7 days',   price: '\u20a62,500' },
    { id: '1m',  name: 'Monthly',  detail: 'Unlimited \u00b7 4 weeks',  price: '\u20a610,000' }
  ]
};
