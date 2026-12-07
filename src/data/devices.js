/**
 * Supported devices.
 * MojoOTT plays inside player apps: a device is listed as supported when a
 * compatible player exists for it. `supported: false` hides it site-wide.
 */
export const devices = [
  { slug: 'firestick', name: 'Amazon Fire TV & Firestick', short: 'Firestick', seoName: 'Firestick & Fire TV', group: 'tv', icon: 'stick', store: 'Amazon Appstore',
    summary: 'Plug the stick into an HDMI port, download a player from the Amazon Appstore and type in your login once. A cheap way to turn an ordinary TV into an IPTV screen.', supported: true },
  { slug: 'android-tv', name: 'Android TV & Google TV', short: 'Android TV', group: 'tv', icon: 'tv', store: 'Google Play Store',
    summary: 'Sony, TCL, Hisense, Philips, NVIDIA Shield and Chromecast with Google TV install players from Google Play, the same store as [Android phones](/installation/android/).', supported: true },
  { slug: 'samsung-tv', name: 'Samsung Smart TV', short: 'Samsung TV', group: 'tv', icon: 'tv', store: 'Samsung Apps (Smart Hub)',
    summary: 'Most Tizen sets need no extra box. Open Smart Hub, install a player and sign in. [LG sets](/installation/lg-tv/) follow nearly the same path.', supported: true },
  { slug: 'lg-tv', name: 'LG Smart TV', short: 'LG TV', group: 'tv', icon: 'tv', store: 'LG Content Store',
    summary: 'webOS televisions download a player from the LG Content Store and run MojoOTT without any extra hardware, much like [Samsung models](/installation/samsung-tv/).', supported: true },
  { slug: 'apple-tv', name: 'Apple TV', short: 'Apple TV', group: 'tv', icon: 'box', store: 'App Store',
    summary: 'tvOS players with the Siri Remote make a tidy living-room setup, and many of the same apps also run on [iPhone and iPad](/installation/iphone/).', supported: true },
  { slug: 'mag', name: 'MAG set-top boxes', short: 'MAG box', seoName: 'MAG Box', group: 'tv', icon: 'box', store: null,
    summary: 'No app to download. Send us the MAC address from the box label, then enter the portal address in the settings menu.', supported: true },
  { slug: 'iphone', name: 'iPhone & iPad', short: 'iPhone & iPad', group: 'mobile', icon: 'phone', store: 'App Store',
    summary: 'Watch on the go with an iOS or iPadOS player, then cast to the TV through [Apple TV](/installation/apple-tv/) or AirPlay at home.', supported: true },
  { slug: 'android', name: 'Android phones & tablets', short: 'Android mobile', seoName: 'Android Phone & Tablet', group: 'mobile', icon: 'tablet', store: 'Google Play Store',
    summary: 'Galaxy, Pixel, Xiaomi and other Android devices use the same players as [Android TV](/installation/android-tv/), so one login covers both.', supported: true },
  { slug: 'windows', name: 'Windows PC', short: 'Windows', group: 'computer', icon: 'laptop', store: 'Microsoft Store',
    summary: 'Install a player from the Microsoft Store, or open your M3U link in a desktop player such as VLC.', supported: true },
  { slug: 'mac', name: 'Mac', short: 'Mac', group: 'computer', icon: 'laptop', store: 'Mac App Store',
    summary: 'MacBooks and iMacs can run a Mac App Store player or VLC, the same approach as on [Windows](/installation/windows/).', supported: true },
];

export const deviceGroups = [
  { id: 'tv', label: 'TVs, sticks and set-top boxes' },
  { id: 'mobile', label: 'Phones and tablets' },
  { id: 'computer', label: 'Computers' },
];

export const supportedDevices = () => devices.filter((d) => d.supported);
