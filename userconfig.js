// User configuration for the startpage - update the palette, location, and your preferred tabs, categories, and links

// Available themes: latte, frappe, mocha, macchiato
const preferredLightTheme = latte;
const preferredDarkTheme = mocha;

let palette = initThemeSystem(preferredLightTheme, preferredDarkTheme);

const default_configuration = {
  overrideStorage: true,
  temperature: {
    location: "Ho Chi Minh City",
    scale: "C",
    // Điền API key miễn phí từ https://openweathermap.org/api để hiện nhiệt độ thật (để trống sẽ hiện placeholder 1°C)
    appId: "",
  },
  clock: {
    format: "k:i p",
    icon_color: palette.maroon,
  },
  additionalClocks: [],
  search: {
    engines: {
      g: ["https://google.com/search?q=", "Google"],
      d: ["https://duckduckgo.com/?q=", "DuckDuckGo"],
      p: ["https://www.perplexity.ai/search/?q=", "PerplexityAI"],
      gh: ["https://github.com/search?q=", "GitHub"],
      yt: ["https://www.youtube.com/results?search_query=", "YouTube"],
    },
    default: "g",
  },
  keybindings: {
    "s": "search-bar",
  },
  disabled: ["weather"],
  localIcons: true,
  localFonts: true,
  fastlink: "https://gemini.google.com",
  openLastVisitedTab: true,
  tabs: [
    {
      name: "myself",
      background_url: "src/img/banners/banner_14.gif",
      categories: [
        {
          name: "workspace",
          links: [
            {
              name: "gmail",
              url: "https://mail.google.com",
              icon: "brand-gmail",
              icon_color: palette.red,
            },
            {
              name: "calendar",
              url: "https://calendar.google.com",
              icon: "calendar-filled",
              icon_color: palette.peach,
            },
            {
              name: "drive",
              url: "https://drive.google.com/drive/home",
              icon: "brand-google-drive",
              icon_color: palette.blue,
            },
            {
              name: "notion",
              url: "https://www.notion.so",
              icon: "brand-notion",
              icon_color: palette.text,
            },
          ],
        },
        {
          name: "study & work",
          links: [
            {
              name: "lms",
              url: "https://lms.hcmut.edu.vn",
              icon: "school",
              icon_color: palette.blue,
            },
            {
              name: "notebooklm",
              url: "https://notebooklm.google.com",
              icon: "notebook",
              icon_color: palette.green,
            },
            {
              name: "global chess",
              url: "https://globalchess.vercel.app",
              icon: "chess",
              icon_color: palette.peach,
            },
            {
              name: "tcinvest",
              url: "https://tcinvest.tcbs.com.vn",
              icon: "chart-line",
              icon_color: palette.red,
            },
          ],
        },
        {
          name: "homelab",
          links: [
            {
              name: "homepage",
              url: "https://khoivu.id.vn",
              icon: "server-bolt",
              icon_color: palette.mauve,
            },
            {
              name: "firefly",
              url: "https://firefly.khoivu.id.vn",
              icon: "pig-money",
              icon_color: palette.peach,
            },
            {
              name: "beszel",
              url: "https://beszel.khoivu.id.vn",
              icon: "activity",
              icon_color: palette.blue,
            },
            {
              name: "adguard",
              url: "https://dns.khoivu.id.vn",
              icon: "shield-check",
              icon_color: palette.green,
            },
          ],
        },
      ],
    },
    {
      name: "dev",
      background_url: "src/img/banners/banner_07.gif",
      categories: [
        {
          name: "code & infra",
          links: [
            {
              name: "github",
              url: "https://github.com",
              icon: "brand-github",
              icon_color: palette.text,
            },
            {
              name: "cloudflare",
              url: "https://one.dash.cloudflare.com",
              icon: "brand-cloudflare",
              icon_color: palette.peach,
            },
            {
              name: "vercel",
              url: "https://vercel.com",
              icon: "brand-vercel",
              icon_color: palette.blue,
            },
            {
              name: "tailscale",
              url: "https://login.tailscale.com/admin/machines",
              icon: "network",
              icon_color: palette.mauve,
            },
          ],
        },
        {
          name: "ai & models",
          links: [
            {
              name: "gemini",
              url: "https://gemini.google.com",
              icon: "sparkles",
              icon_color: palette.blue,
            },
            {
              name: "openrouter",
              url: "https://openrouter.ai",
              icon: "route",
              icon_color: palette.mauve,
            },
            {
              name: "huggingface",
              url: "https://huggingface.co",
              icon: "mood-smile",
              icon_color: palette.yellow,
            },
            {
              name: "nvidia nim",
              url: "https://build.nvidia.com",
              icon: "cpu",
              icon_color: palette.green,
            },
          ],
        },
        {
          name: "docs & feeds",
          links: [
            {
              name: "ros 2 docs",
              url: "https://docs.ros.org",
              icon: "robot",
              icon_color: palette.teal,
            },
            {
              name: "hackernews",
              url: "https://news.ycombinator.com",
              icon: "news",
              icon_color: palette.peach,
            },
            {
              name: "selfh.st",
              url: "https://selfh.st",
              icon: "brand-firebase",
              icon_color: palette.red,
            },
            {
              name: "r/selfhosted",
              url: "https://www.reddit.com/r/selfhosted",
              icon: "brand-reddit",
              icon_color: palette.mauve,
            },
          ],
        },
      ],
    },
    {
      name: "chi ll",
      background_url: "src/img/banners/banner_15.gif",
      categories: [
        {
          name: "social & reading",
          links: [
            {
              name: "ao3",
              url: "https://archiveofourown.org/",
              icon: "brand-ao3",
              icon_color: palette.red,
            },
            {
              name: "youtube",
              url: "https://www.youtube.com",
              icon: "brand-youtube",
              icon_color: palette.peach,
            },
            {
              name: "reddit",
              url: "https://www.reddit.com/r/unixporn",
              icon: "brand-reddit",
              icon_color: palette.mauve,
            },
            {
              name: "facebook",
              url: "https://www.facebook.com",
              icon: "brand-facebook",
              icon_color: palette.blue,
            },
          ],
        },
        {
          name: "chess & games",
          links: [
            {
              name: "chess.com",
              url: "https://www.chess.com",
              icon: "chess-knight",
              icon_color: palette.green,
            },
            {
              name: "lichess",
              url: "https://lichess.org",
              icon: "chess-rook",
              icon_color: palette.text,
            },
            {
              name: "hoyolab",
              url: "https://www.hoyolab.com",
              icon: "device-gamepad",
              icon_color: palette.blue,
            },
            {
              name: "stremio",
              url: "https://web.stremio.com",
              icon: "player-play",
              icon_color: palette.mauve,
            },
          ],
        },
        {
          name: "extras",
          links: [
            {
              name: "monkeytype",
              url: "https://monkeytype.com",
              icon: "keyboard",
              icon_color: palette.yellow,
            },
            {
              name: "anilist",
              url: "https://anilist.co/home",
              icon: "brand-funimation",
              icon_color: palette.blue,
            },
            {
              name: "telegram",
              url: "https://web.telegram.org",
              icon: "brand-telegram",
              icon_color: palette.teal,
            },
          ],
        },
      ],
    },
  ],
};

const CONFIG = new Config(default_configuration, palette);

const root = document.querySelector(":root");
root.style.setProperty("--bg", palette.mantle);
root.style.setProperty("--accent", palette.blue);
