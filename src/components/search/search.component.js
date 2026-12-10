// Search component, supports multiple search engines
class Search extends Component {
  refs = {
    search: '#search',
    input: '#search input[type="text"]',
    engines: '.search-engines',
    close: '.close',
  };

  /**
   * Initialise the search component with configured engines
   */
  constructor() {
    super();

    this.engines = CONFIG.search.engines;
  }

  /**
   * Define the style for the search component using the current palette
   * @returns {string} CSS styles for the search component
   */
  style() {
    return `
      #search {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          width: calc(100% - 2px);
          height: 100%;
          background: ${CONFIG.palette.mantle}cc;
          z-index: 99;
          visibility: hidden;
          top: 0;
          transform: translateY(-100%);
          backdrop-filter: blur(5px);
          transition: transform .2s ease-in-out, visibility .2s;
          will-change: transform;
      }

      #search.active {
          transform: translateY(0);
          visibility: visible;
      }

      #search > div {
          position: relative;
          width: 80%;
      }

      #search input {
          border: 0;
          outline: 0;
          width: 100%;
          box-shadow: inset 0 -2px ${CONFIG.palette.crust};
          padding: .5em 0;
          background: none;
          font: 500 22px 'Roboto', sans-serif;
          letter-spacing: 1px;
          color: ${CONFIG.palette.lavender};
      }

      #search input:focus {
          box-shadow: inset 0 -2px ${CONFIG.palette.lavender};
      }

      #search input::selection {
          background: ${CONFIG.palette.overlay2};
          color: ${CONFIG.palette.base};
      }

      #search .close {
          background: 0;
          border: 0;
          outline: 0;
          color: ${CONFIG.palette.lavender};
          position: absolute;
          right: 0;
          cursor: pointer;
          top: 15px;
      }

      #search .close:hover {
          filter: opacity(.5);
      }

      .search-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1em;
          margin: 1em 0 0 0;
      }

      .search-engines {
          list-style: none;
          color: ${CONFIG.palette.overlay1};
          display: flex;
          padding: 0;
          margin: 0;
      }

      .address-bar-hint {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: ${CONFIG.palette.overlay1};
          font: 400 12px 'Roboto', sans-serif;
          user-select: none;
          white-space: nowrap;
      }

      .address-bar-hint kbd {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          font: 700 10px/1 ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
          color: ${CONFIG.palette.lavender};
          background: ${CONFIG.palette.surface0};
          border: 1px solid ${CONFIG.palette.surface2};
          border-bottom: 2px solid ${CONFIG.palette.lavender};
          border-radius: 4px;
      }

      .search-engines li p {
          cursor: default;
          transition: all .2s;
          font-size: 12px;
          font-family: 'Roboto', sans-serif;
      }

      .search-engines li {
          margin: 0 1em 0 0;
      }

      .search-engines li.active {
          color: ${CONFIG.palette.lavender};
          font-weight: 700;
      }
    `;
  }

  /**
   * Import required fonts and icons for the search display
   * @returns {Array<string>} Array of resource imports
   */
  imports() {
    return [];
  }

  /**
   * Render the search overlay template
   * @returns {string} HTML template for the search component
   */
  template() {
    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
    const modKey = isMac ? '⌘' : 'Ctrl';

    return `
        <div id="search">
          <div>
            <input type="text" spellcheck="false" placeholder="search">
            <button class="close" aria-label="Close search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div class="search-footer">
              <ul class="search-engines"></ul>
              <span class="address-bar-hint">
                <kbd>${modKey}</kbd>+<kbd>L</kbd> address bar
              </span>
            </div>
          </div>
        </div>
    `;
  }

  /**
   * Load available search engines into the interface
   * @returns {void}
   */
  loadEngines() {
    const html = Object.keys(this.engines)
      .map((key) => `<li><p title="${this.engines[key][1]}">!${key}</p></li>`)
      .join('');
    this.refs.engines.innerHTML = html;
  }

  /**
   * Activate the search overlay
   * @returns {void}
   */
  activate() {
    this.refs.search.classList.add('active');
    this.refs.input.scrollIntoView();
    setTimeout(() => this.refs.input.focus(), 100);
  }

  /**
   * Deactivate the search overlay
   * @returns {void}
   */
  deactivate() {
    this.refs.search.classList.remove('active');
    this.refs.input.blur();
  }

  /**
   * Check if the input is a valid URL
   * @param {string} input - The input string to check
   * @returns {boolean} True if the input is a valid URL
   */
  isValidUrl(input) {
    const urlPatterns = [
      // Domain with TLD (e.g., google.com, github.com)
      /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/,
      // Full URLs with protocol
      /^https?:\/\/.+/,
      // URLs with www prefix
      /^www\..+/,
      // IP addresses
      /^(\d{1,3}\.){3}\d{1,3}(:\d+)?(\/.*)?$/,
      // localhost with optional port
      /^localhost(:\d+)?(\/.*)?$/
    ];

    return urlPatterns.some(pattern => pattern.test(input.trim()));
  }

  /**
   * Format URL for navigation
   * @param {string} url - The URL to format
   * @returns {string} Properly formatted URL with protocol
   */
  formatUrl(url) {
    url = url.trim();

    if (/^https?:\/\//.test(url)) {
      return url;
    }

    if (/^www\./.test(url)) {
      return `https://${url}`;
    }

    if (/^localhost/.test(url) || /^(\d{1,3}\.){3}\d{1,3}/.test(url)) {
      return `http://${url}`;
    }

    return `https://${url}`;
  }

  /**
   * Handle search input and engine selection
   * @param {KeyboardEvent} event - The keyboard event from user input
   * @returns {void}
   */
  handleSearch(event) {
    const { target, key } = event;

    let args = target.value.split(' ');
    let prefix = args[0];

    const defaultEngineKey = CONFIG.search.default || 'd';
    let engine = this.engines[defaultEngineKey]?.[0] || this.engines['d'][0];

    if (key === 'Escape') {
      this.deactivate();
      return;
    }

    // Highlight active engine based on prefix
    this.refs.engines.childNodes.forEach((node) => {
      if (prefix === node.firstChild.innerHTML)
        node.classList.add('active');
      else
        node.classList.remove('active');
    });

    if (key === 'Enter') {
      const fullInput = target.value.trim();

      if (this.isValidUrl(fullInput)) {
        window.location = this.formatUrl(fullInput);
        return;
      }

      // Check for engine prefix (e.g., !g for Google)
      if (prefix.startsWith('!')) {
        const engineKey = prefix.slice(1);
        if (Object.prototype.hasOwnProperty.call(this.engines, engineKey)) {
          engine = this.engines[engineKey][0];
          args = args.slice(1);
        }
      }

      window.location = engine + encodeURIComponent(args.join(' '));
    }
  }

  /**
   * Handle browser address bar shortcuts while the search overlay is open
   * Copies any partial query to the clipboard and closes the overlay cleanly
   * @param {KeyboardEvent} event - The keyboard event from user input
   * @returns {void}
   */
  handleAddressBarShortcut(event) {
    const keyLower = event.key ? event.key.toLowerCase() : '';
    const isAddressBarShortcut =
      ((event.ctrlKey || event.metaKey) && !event.altKey && (event.code === 'KeyL' || keyLower === 'l')) ||
      (event.altKey && !event.ctrlKey && !event.metaKey && (event.code === 'KeyD' || keyLower === 'd')) ||
      event.key === 'F6';

    if (!isAddressBarShortcut) return;

    const query = this.refs.input.value.trim();
    if (query && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(query).catch(() => {});
    }

    this.deactivate();
  }

  /**
   * Set up event listeners for search interactions
   * @returns {void}
   */
  setEvents() {
    this.refs.search.onkeydown = (e) => this.handleAddressBarShortcut(e);
    this.refs.search.onkeyup = (e) => this.handleSearch(e);
    this.refs.close.onclick = () => this.deactivate();

    this._onWindowBlur = () => {
      if (this.refs.search.classList.contains('active')) {
        this.deactivate();
      }
    };
    window.addEventListener('blur', this._onWindowBlur);
  }

  /**
   * Clean up window listeners when component is disconnected from DOM
   * @returns {void}
   */
  disconnectedCallback() {
    if (this._onWindowBlur) {
      window.removeEventListener('blur', this._onWindowBlur);
    }
  }

  /**
   * Initialise the search component when connected to DOM
   * @returns {void}
   */
  connectedCallback() {
    this.render().then(() => {
      this.loadEngines();
      this.setEvents();
    });
  }
}
