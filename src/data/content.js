/** Marketing content blocks. Every claim in this file must stay accurate for MojoOTT. */

export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Weekly rounds, cup ties and European nights each get a channel slot, and the guide lists the kick-off times a day ahead.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL games', text: 'National sports networks sit beside game-by-game channels, so one fixture is quick to find on a busy night.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Grand prix weekends and fight cards are collected into their own groups for the evenings they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A big VOD movie library', text: 'New releases, old favourites and genre shelves across 200,000+ VOD titles, with poster art, year and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Whole series on demand', text: 'Series are split into seasons and episodes, so you can begin at the pilot or pick up where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A separate 4K shelf', text: 'Ultra HD channels and titles have their own groups, and a Full HD copy usually sits next to them for slower lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News at home and abroad', text: 'National and international news channels run round the clock, from the morning bulletin to breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations are grouped by city, each row showing what is on now and next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and travel', text: 'Cooking, travel, reality, nature and music channels for the evenings without a big match.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for kids', text: 'Cartoons and children’s TV sit in their own groups, and most player apps can lock them away from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie nights', text: 'Animated features and all-ages films in the VOD library for a Sunday on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV in your first language', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for households that switch between two languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Unsure? Ask for a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'View plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'The plan opens as a ready-written chat message. Once payment is arranged, your [Xtream, M3U or MAG login](/blog/choose-iptv-plan/) arrives in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Sign in and watch', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. A human is on WhatsApp if you get stuck.', href: '/installation/', cta: 'See setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'mj-netflix-4k-series': [1920, 952], 'mj-anime-library': [1920, 951], 'mj-disney-series': [1920, 951],
  'mj-college-football-live': [1920, 951], 'mj-nba-summer-league': [1920, 946], 'mj-mlb-at-bat': [1920, 946],
  'mj-general-news-hour': [1920, 947], 'mj-world-news-live': [1920, 950], 'mj-sports-studio-talk': [1920, 946],
  'mj-f1-paddock': [1920, 946], 'mj-ucl-replay-night': [1920, 952], 'mj-ucl-replay-day': [1920, 950],
  'mj-hbo-drama': [1920, 918], 'mj-abc-morning-show': [1920, 980], 'mj-cbs-saturday-feature': [1920, 971],
  'mj-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('mj-tsn-hockey'), title: 'A hockey game next to the day’s schedule', text: 'Live ice hockey in the player window, a sports channel list on the side and the programme guide running along the bottom.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('mj-netflix-4k-series'), title: 'Series in Ultra HD', text: 'A 4K series section with poster art, year and rating on each tile, and a long list of series groups to the left.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('mj-abc-morning-show'), title: 'Local stations by city', text: 'Regional stations of a national network, a morning show on screen and the timeline guide showing what follows.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('mj-college-football-live'), title: 'College football on a Saturday', text: 'A live game on a sports network with more matchups and kick-off times listed in the same group.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('mj-anime-library'), title: 'An anime poster shelf', text: 'Anime series in a poster grid, long-running titles beside new seasons, each dated and rated.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('mj-ucl-replay-night'), title: 'European club football replays', text: 'A replay channel with the match clock and score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('mj-hbo-drama'), title: 'Premium drama channels', text: 'A premium entertainment group, a period drama in the preview window and its sister channels beside it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('mj-mlb-at-bat'), title: 'One channel for each ball game', text: 'A baseball package with every game on its own channel, named by the two teams and the first pitch.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('mj-disney-series'), title: 'Family and animated shows', text: 'A family series category sorted by date added, live-action and cartoon artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('mj-f1-paddock'), title: 'Race weekend coverage', text: 'Motorsport channels in several languages, here with a paddock interview before the race.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('mj-general-news-hour'), title: 'General channels at bulletin time', text: 'An entertainment group in which each channel shows its current programme, with an evening news bulletin playing.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('mj-nba-summer-league'), title: 'Basketball, game by game', text: 'A separate channel per basketball game, the player showing a summer-league final screen.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('mj-world-news-live'), title: 'International news round the clock', text: 'A news category of non-stop channels with the current programme listed beside the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('mj-ucl-replay-day'), title: 'Afternoon football replay', text: 'Another club-football replay channel, a daytime match in progress and the score at the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('mj-cbs-saturday-feature'), title: 'A Saturday feature on a regional station', text: 'A regional station airing a weekend feature, the next programmes queued in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('mj-sports-studio-talk'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, a studio analysis show on air.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'home regions' },
];

export const features = [
  { icon: 'spark', title: 'Picture up to 4K', text: 'Many channels and titles stream in 4K Ultra HD, the rest in Full HD. The result also depends on your device and on [your internet speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A proper TV guide', text: 'The EPG loads inside supported apps, so you can see tonight’s schedule at a glance instead of flicking through channels.' },
  { icon: 'devices', title: 'Use the hardware you have', text: 'Add a player app to a [TV, stick, phone or computer](/devices/) you already own. There is nothing to buy from us.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U link or a MAG portal. The [plan guide](/blog/choose-iptv-plan/) explains which one fits which app.' },
  { icon: 'grid', title: 'Channels in tidy groups', text: 'Sport, news, kids, movies and world TV are sorted by type and country, so the [channel list](/channels/) stays easy to scan.' },
  { icon: 'screens', title: 'Pick 1, 2 or 3 screens', text: 'Install on as many devices as you like. Your [plan](/pricing/) decides how many play together.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Message the [support team](/support/) any time of day and get an answer based on your actual setup.' },
  { icon: 'gift', title: 'Free trial first', text: 'Request a [free trial](/free-trial/) and test the picture on your own TV and connection before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try before you pay', text: 'A [free trial](/free-trial/) lets you test MojoOTT on your own screen first.' },
  { icon: 'plans', title: 'Clear pricing', text: 'Each [plan card](/pricing/) shows its total, its length and its screens. No contract, no surprise fees.' },
  { icon: 'shield', title: 'A 5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for homes in the USA, Canada and Europe, with channels collected from all over the world.' },
];

/** Movie & series poster strip (processed in public/images/posters). */
export const posters = Array.from({ length: 24 }, (_, i) => `/images/posters/mj-poster-${String(i + 1).padStart(2, '0')}.webp`);
