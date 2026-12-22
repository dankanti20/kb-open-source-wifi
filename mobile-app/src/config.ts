// =========================================================
// KB Open Source app settings. Change these to match your hotspot.
// =========================================================

export type Package = {
  id: string;
  name: string;
  detail: string;
  price: string;
  popular?: boolean;
};

export const config = {
  brandName: 'KB Open Source',
  tagline: 'Fast, unlimited internet · 10 Mbps',

  // Put your real support number here.
  supportPhone: '[YOUR SUPPORT NUMBER]',

  // The address customers' phones use to reach the hotspot login page.
  // Use the hotspot's DNS name (e.g. http://login.kbwifi) or the router's
  // hotspot IP (e.g. http://10.5.50.1). The IP is the most reliable.
  // Customers can also change it in the app's Settings.
  defaultHotspotUrl: 'http://10.5.50.1',

  // 'same'  = voucher password is the same as the code
  // 'blank' = no password
  voucherPassword: 'same' as 'same' | 'blank',

  // Online payment page. Leave '' until you have one.
  // {package} and {phone} are filled in automatically.
  buyUrl: '',

  packages: [
    { id: '2h', name: '2 Hours', detail: 'Unlimited · 2 hours', price: '₦200' },
    { id: '15h', name: '15 Hours', detail: 'Unlimited · 15 hours', price: '₦500' },
    { id: '3d', name: '3 Days', detail: 'Unlimited · 75 hours', price: '₦1,200', popular: true },
    { id: '1w', name: '1 Week', detail: 'Unlimited · 7 days', price: '₦2,500' },
    { id: '1m', name: 'Monthly', detail: 'Unlimited · 4 weeks', price: '₦10,000' },
  ] as Package[],
};

// Colours: same as the captive portal (style.css).
export const colors = {
  accent: '#0F766E',
  accentDark: '#0B5A54',
  accentSoft: '#DDF1EC',
  heroText: '#E2F3EF',
  ink: '#14161A',
  muted: '#5B616B',
  ground: '#F6F5F1',
  card: '#FFFFFF',
  line: '#E6E4DD',
  field: '#D9D6CE',
  fieldBg: '#FBFAF7',
  tag: '#F2A93B',
  tagInk: '#3A2500',
  error: '#B42318',
  errorSoft: '#FDECEA',
};
