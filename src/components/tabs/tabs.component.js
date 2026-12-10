
// Component for rendering navigation links within tabs
class Links extends Component {
  static KEY_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

  /**
   * Initialise the Links component
   */
  constructor() {
    super();
  }

  /**
   * Resolves the keyboard shortcut key for a link based on its grid position
   * @param {Object} link - Link object
   * @param {number} categoryIndex - Zero-based category row index
   * @param {number} linkIndex - Zero-based link column index
   * @returns {string} Single lowercase shortcut key or empty string
   */
  static getShortcutKey(link, categoryIndex, linkIndex) {
    if (link.shortcut && typeof link.shortcut === "string") {
      return link.shortcut.trim().toLowerCase().slice(0, 1);
    }

    const row = Links.KEY_ROWS[categoryIndex];
    return row && linkIndex < row.length ? row[linkIndex] : "";
  }

  /**
   * Generates icon HTML (with optional shortcut kbd overlay) for a link
   * @param {Object} link - Link object containing icon properties
   * @param {string} shortcut - Assigned keyboard shortcut key
   * @returns {string} HTML string for the icon wrapper or fallback kbd
   */
  static getIcon(link, shortcut) {
    const defaultColor = CONFIG.palette.base;
    const kbdColor = link.icon_color ?? "var(--flavour)";
    const kbd = shortcut
      ? `<kbd class="shortcut-kbd" style="--kbd-color: ${kbdColor}">${shortcut.toUpperCase()}</kbd>`
      : "";

    if (link.icon) {
      return `<span class="link-icon-wrap">
        <i class="ti ti-${link.icon} link-icon"
           style="color: ${link.icon_color ?? defaultColor}"></i>
        ${kbd}
      </span>`;
    }

    return shortcut
      ? `<kbd class="shortcut-kbd shortcut-kbd--fallback" style="--kbd-color: ${kbdColor}">${shortcut.toUpperCase()}</kbd>`
      : "";
  }

  /**
   * Generates HTML for all links in a specific tab
   * @param {string} tabName - Name of the tab to render links for
   * @param {Array} tabs - Array of tab objects
   * @returns {string} HTML string containing all links
   */
  static getAll(tabName, tabs) {
    const { categories } = tabs.find((f) => f.name === tabName);

    return `
      ${categories
        .map(({ name, links }, categoryIndex) => {
          return `
          <li>
            <h1>${name}</h1>
              <div class="links-wrapper">
              ${links
              .map((link, linkIndex) => {
                const shortcut = Links.getShortcutKey(link, categoryIndex, linkIndex);
                return `
                  <div class="link-info">
                    <a href="${link.url}" target="_blank" rel="noopener noreferrer"${shortcut ? ` data-shortcut="${shortcut}"` : ""}>
                      ${Links.getIcon(link, shortcut)}
                      ${link.name ? `<p class="link-name">${link.name}</p>` : ""}
                    </a>
                </div>`;
              })
              .join("")}
            </div>
          </li>`;
        })
        .join("")}
    `;
  }
}

/**
 * Component for rendering tab categories with background styling
 */
class Category extends Component {
  /**
   * Initialise the Category component
   */
  constructor() {
    super();
  }

  /**
   * Generates HTML for all tab categories (banner backgrounds are lazy-loaded on activation)
   * @param {Array} tabs - Array of tab objects
   * @returns {string} HTML string containing all categories
   */
  static getAll(tabs) {
    return `
      ${tabs
        .map(({ name, background_url }, index) => {
          return `<ul class="${name}" data-bg="${background_url}" ${index == 0 ? "active" : ""}>
            <div class="banner"></div>
            <div class="links">${Links.getAll(name, tabs)}</div>
          </ul>`;
        })
        .join("")}
    `;
  }
}

/**
 * Main tabs component for displaying categorised links and navigation
 */
class Tabs extends Component {
  refs = {
    panels: "#panels",
  };

  /**
   * Initialise the tabs component with configuration
   */
  constructor() {
    super();
    this.tabs = CONFIG.tabs;
  }

  /**
   * Returns CSS import dependencies for this component
   * @returns {string[]} Array of CSS file paths
   */
  imports() {
    return [
      this.getResource('icons', 'tabler'),
      this.getResource('libs', 'awoo'),
    ];
  }

  /**
   * Generates component CSS styles
   * @returns {string} CSS styles for the tabs component
   */
  style() {
    return `
      status-bar {
          bottom: -70px;
          height: 32px;
          background: ${CONFIG.palette.base};
          border-radius: 4px;
          box-shadow: 0 10px 20px rgba(0, 0, 0, .25);
      }

      #panels, #panels ul,
      #panels .links {
          position: absolute;
      }

      .nav {
          color: #fff;
      }

      #panels {
          border-radius: 5px 0 0 5px;
          width: 90%;
          max-width: 1200px;
          height: 450px;
          right: 0;
          left: 0;
          top: 0;
          bottom: 0;
          margin: auto;
          box-shadow: 0 5px 10px rgba(0, 0, 0, .2);
          background: ${CONFIG.palette.base};
      }

      .categories {
          width: 100%;
          height: 100%;
          overflow: hidden;
          position: relative;
          border-radius: 10px 0 0 10px;
      }

      .categories ul {
          --panelbg: transparent;
          --flavour: var(--accent);
          width: 100%;
          height: 100%;
          right: 0;
          transform: translateX(-100%);
          background: ${CONFIG.palette.base};
          background-repeat: no-repeat;
          background-size: contain;
          transition: transform .6s;
          will-change: transform;
          /* animation: scroll 25s ease-in-out infinite; */
      }

      @keyframes scroll {
          50% {
              background-position-x: -240px;
          }
      }

      .categories ul:nth-child(1) {
          --flavour: ${CONFIG.palette.green};
      }

      .categories ul:nth-child(2) {
          --flavour: ${CONFIG.palette.peach};
      }

      .categories ul:nth-child(3) {
          --flavour: ${CONFIG.palette.red};
      }

      .categories ul:nth-child(4) {
          --flavour: ${CONFIG.palette.blue};
      }
      .categories ul:nth-child(5) {
          --flavour: ${CONFIG.palette.mauve};
      }

      .categories ul .links {
          box-shadow: inset -1px 0 var(--flavour);
      }

      .categories ul[active] {
          transform: translateX(0);
          z-index: 1;
      }

      .categories .links {
          right: 0;
          width: 70%;
          height: 100%;
          background: ${CONFIG.palette.base};
          padding: 5%;
          flex-wrap: wrap;
      }

      .categories .links li {
          list-style: none;
      }

      .categories ul .links a {
          position: relative;
          color: ${CONFIG.palette.text};
          text-decoration: none;
          font: 700 18px 'Roboto', sans-serif;
          transition: transform .2s, box-shadow .2s, color .2s;
          display: inline-flex;
          align-items: center;
          padding: .4em .7em;
          background: ${CONFIG.palette.mantle};
          box-shadow: 0 4px ${CONFIG.palette.mantle}, 0 5px 10px rgb(0 0 0 / 20%);
          border-radius: 2px;
          margin-bottom: .7em;
      }

      .categories .link-info {
          display: inline-flex;
      }

      .categories .link-info:not(:last-child) { margin-right: .5em; }

      .categories ul .links a:hover {
          transform: translate(0, 4px);
          box-shadow: 0 0 rgba(0, 0, 0, 0.25), 0 0 0 rgba(0, 0, 0, .5), 0 -0px 5px rgba(0, 0, 0, .1);
          color: var(--flavour);
      }

      .categories ul::after {
          content: attr(class);
          position: absolute;
          display: flex;
          text-transform: uppercase;
          overflow-wrap: break-word;
          width: 25px;
          height: 250px;
          padding: 1em;
          margin: auto;
          border-radius: 5px;
          box-shadow: inset 0 0 0 2px var(--flavour);
          left: calc(15% - 42.5px);
          bottom: 0;
          top: 0;
          background: linear-gradient(to top, rgb(50 48 47 / 90%), transparent);
          color: var(--flavour);
          letter-spacing: 1px;
          font: 500 30px 'Nunito', sans-serif;
          text-align: center;
          flex-wrap: wrap;
          word-break: break-all;
          align-items: center;
          backdrop-filter: blur(3px);
      }

      .categories .links li:not(:last-child) {
          box-shadow: 0 1px 0 ${CONFIG.palette.text};
          padding: 0 0 .5em 0;
          margin-bottom: 1.5em;
      }

      .categories .links li h1 {
          color: ${CONFIG.palette.text};
        opacity: 0.5;
          font-size: 13px;
          margin-bottom: 1em;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-family: 'Raleway', sans-serif;
      }

      .categories .link-icon-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 27px;
          height: 27px;
          flex-shrink: 0;
      }

      .categories .link-icon {
          font-size: 27px;
          color: ${CONFIG.palette.text};
          transition: opacity .15s ease, transform .15s ease;
      }

      .categories .link-icon-wrap + .link-name {
          margin-left: 10px;
      }

      .categories .shortcut-kbd {
          position: absolute;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 24px;
          height: 24px;
          padding: 0 5px;
          font: 700 12px/1 ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
          color: var(--kbd-color, var(--flavour));
          background: ${CONFIG.palette.surface0};
          border: 1px solid ${CONFIG.palette.surface2};
          border-bottom: 2.5px solid var(--kbd-color, var(--flavour));
          border-radius: 5px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
          opacity: 0;
          transform: scale(0.8);
          pointer-events: none;
          user-select: none;
          transition: opacity .15s ease, transform .15s ease;
      }

      .categories .shortcut-kbd--fallback {
          top: -7px;
          left: -7px;
          min-width: 20px;
          height: 20px;
          font-size: 11px;
      }

      #panels.show-shortcuts .categories .link-icon {
          opacity: 0;
          transform: scale(0.75);
      }

      #panels.show-shortcuts .categories .shortcut-kbd {
          opacity: 1;
          transform: scale(1);
      }

      .categories .links-wrapper {
          display: flex;
          flex-wrap: wrap;
      }

      .ti {
          animation: fadeInAnimation ease .5s;
          animation-iteration-count: 1;
          animation-fill-mode: forwards;
          height: 27px;
          width: 27px;
      }

      @keyframes fadeInAnimation {
          0% {
              opacity: 0;
          }
          100% {
              opacity: 1;
          }
      }
    `;
  }

  /**
   * Generates HTML template for the tabs component
   * @returns {string} HTML template with panels and categories
   */
  template() {
    return `
      <div id="links" class="-">

        <div id="panels">
          <div class="categories">
            ${Category.getAll(this.tabs)}
            <search-bar></search-bar>
          </div>
          <status-bar class="!-"></status-bar>
        </div>
      </div>
    `;
  }

  /**
   * Resolves a physical keyboard key to a lowercase shortcut character
   * @param {KeyboardEvent} event - Keyboard event
   * @returns {string} Lowercase key character or empty string
   */
  getPressedShortcutKey(event) {
    if (event.code && event.code.startsWith("Key")) {
      return event.code.slice(3).toLowerCase();
    }
    if (event.code && event.code.startsWith("Digit")) {
      return event.code.slice(5);
    }
    return event.key && event.key.length === 1 ? event.key.toLowerCase() : "";
  }

  /**
   * Checks whether an input or the search overlay is currently active
   * @param {KeyboardEvent} event - Keyboard event
   * @returns {boolean} True if link shortcuts should be suppressed
   */
  isInputActive(event) {
    const searchBar = this.shadow.querySelector("search-bar");
    if (searchBar && searchBar.shadow && searchBar.shadow.querySelector("#search.active")) {
      return true;
    }

    const path = event.composedPath ? event.composedPath() : [event.target];
    return path.some(
      (el) =>
        el &&
        (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable),
    );
  }

  /**
   * Shows or hides the keyboard shortcut kbd indicators
   * @param {boolean} visible - Whether indicators should be shown
   */
  setShortcutsVisible(visible) {
    if (!this.refs.panels) return;
    this.refs.panels.classList.toggle("show-shortcuts", visible);
  }

  /**
   * Registers keyboard listeners for Alt-hold shortcut hints and navigation
   */
  setEvents() {
    this._onKeyDown = (event) => {
      if (this.isInputActive(event)) {
        this.setShortcutsVisible(false);
        return;
      }

      if (event.key === "Alt" && !event.ctrlKey && !event.metaKey) {
        this.setShortcutsVisible(true);
        return;
      }

      if (!event.altKey || event.ctrlKey || event.metaKey) return;

      const key = this.getPressedShortcutKey(event);
      if (!key) return;

      const activeTab = this.shadow.querySelector(".categories ul[active]");
      if (!activeTab) return;

      const targetLink = activeTab.querySelector(`a[data-shortcut="${key}"]`);
      if (!targetLink) return;

      event.preventDefault();
      event.stopPropagation();
      this.setShortcutsVisible(false);
      targetLink.click();
    };

    this._onKeyUp = (event) => {
      if (event.key === "Alt" || !event.altKey) {
        this.setShortcutsVisible(false);
      }
    };

    this._onBlur = () => this.setShortcutsVisible(false);
    this._onVisibilityChange = () => {
      if (document.hidden) this.setShortcutsVisible(false);
    };

    document.addEventListener("keydown", this._onKeyDown);
    document.addEventListener("keyup", this._onKeyUp);
    window.addEventListener("blur", this._onBlur);
    document.addEventListener("visibilitychange", this._onVisibilityChange);
  }

  /**
   * Component lifecycle callback when element is connected to DOM
   */
  connectedCallback() {
    this.render().then(() => {
      this.setEvents();
    });
  }

  /**
   * Component lifecycle callback when element is disconnected from DOM
   */
  disconnectedCallback() {
    if (this._onKeyDown) document.removeEventListener("keydown", this._onKeyDown);
    if (this._onKeyUp) document.removeEventListener("keyup", this._onKeyUp);
    if (this._onBlur) window.removeEventListener("blur", this._onBlur);
    if (this._onVisibilityChange) {
      document.removeEventListener("visibilitychange", this._onVisibilityChange);
    }
  }
}
