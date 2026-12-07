import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * Steps stay app-neutral: the MojoOTT team tells each customer which login type
 * (Xtream Codes, M3U link or MAG portal) and which player suit their hardware.
 */

const loginStep = {
  title: 'Enter your MojoOTT login',
  body: 'Use the login type we sent: Xtream Codes (server address, username, password) or an M3U link. Type slowly. Logins are case-sensitive, and a space left after the password is the most common reason for a “login failed” message. The [plan guide](/blog/choose-iptv-plan/) explains the three login types.',
};

const firstLoadStep = {
  title: 'Let the first load finish',
  body: 'On the first sign-in the app downloads the channel list and the TV guide, which may take a minute or two. Then open a group, start a channel and star the ones you watch most so they stay at the top.',
};

const sharedRequirements = [
  'A MojoOTT plan or free trial, plus the login details we sent on WhatsApp',
  'A steady internet connection (for a TV, a network cable beats Wi-Fi)',
  'A little free storage on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details by hand instead of pasting. Look for capital letters and for the number 0 versus the letter O, and make sure the server address begins with “http://” and ends with a port number. Still refused? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels pause or buffer',
    a: 'Restart the device and the router, use a cable if you can and pause large downloads on the network. Also check you are inside the screen limit of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) covers the rest in order.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data may arrive a few minutes after the first sign-in. If it stays blank, find “Refresh EPG” or “Update guide” in the app settings, then see the [troubleshooting page](/support/troubleshooting/).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick gives almost any TV with an HDMI port access to MojoOTT. Download one player from the Amazon Appstore, enter your login once, and the channel list is waiting each time you switch the TV on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition television, signed in with an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'From the Fire TV home screen choose Find, then Search. Or hold the microphone button on the remote and say the name of the player our team suggested.' },
      { title: 'Install the player', body: 'Open the app page, select Get or Download and wait until the button turns into Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Go to Settings, Applications, Manage Installed Applications, pick the player, then Clear cache and Force stop. Restart the stick from Settings, My Fire TV. A nearly full stick is the usual culprit, so delete apps you never open.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all install players straight from Google Play. After signing in, MojoOTT feels like a built-in app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in with a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and choose Search for apps. On older Android TV models, open the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (the [getting started page](/support/getting-started/) names current options), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its logo', a: 'Open Settings, Apps, select the player and clear cache and data. Restart through Settings, System, Restart, then log in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store with several IPTV players. Some accept your MojoOTT login on the TV itself, while others display a device code to activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same path.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install and launch', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login box, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your MojoOTT M3U link or Xtream details. Other apps let you sign in on the TV. You can also pass the code to the [MojoOTT team](/contact/) to check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'Store catalogues change by country and model year. Ask us for another player that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Install a player there and MojoOTT streams on the TV with no extra hardware. The steps are very close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models simply call Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, press Install and start it from the home bar once it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your MojoOTT playlist. Otherwise type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering guide](/blog/fix-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, MojoOTT plays inside an App Store player controlled with the Siri Remote, a very tidy living-room setup. Guides for the other screens in your home are listed in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'On the home screen, launch the App Store and select Search.' },
      { title: 'Get the player', body: 'Find the player we suggested, press Get and open it after the download.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and pick Restart, or use Settings, System, Restart. If it persists, delete and reinstall the app and [tell us](/contact/).' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load MojoOTT from a portal that identifies the box by its MAC address. We attach the box to your plan and send a portal address for you to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the label under the box (normally beginning 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the label to MojoOTT [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box go to Settings, System settings, Servers, Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 “MojoOTT”, type the URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal or unplug the box for ten seconds. The MojoOTT channel list loads on start-up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears on start-up', a: 'Compare the MAC address you sent with the label character by character, check the portal URL for typos and restart. If it still fails, [message us](/contact/) a photo of the label.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, MojoOTT goes with you on iPhone and iPad: kitchen, garden or hotel room. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and allow the player to use it. Live TV uses a lot of data, and the [buffering guide](/blog/fix-iptv-buffering/) has tips for keeping usage low.' },
    ],
  },
  android: {
    intro: 'Google Play has many IPTV players for Android phones and tablets, so MojoOTT can go wherever you have a [steady connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to show the channel on your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, your player, Battery, and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On Windows, use a dedicated IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is nearly identical.',
    requirements: ['A PC with Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In VLC, choose Media, Open Network Stream, paste your M3U link and press Play. In an IPTV player, follow the next step instead.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC shows only one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch in a native Mac App Store player or open the playlist in VLC, the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent version of macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official site.' },
      { title: 'Load the playlist', body: 'In VLC choose File, Open Network, paste your M3U link and click Open. In an IPTV player, enter your MojoOTT login as shown next.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window, Playlist for the full list. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Players change often, so the [MojoOTT team](/contact/) recommends one that runs well on your exact model today. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
