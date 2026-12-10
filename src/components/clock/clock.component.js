// Clock component for displaying main time and additional timezone clocks
class Clock extends Component {
  refs = {
    clockContainer: ".clock-container",
    icon: ".clock-icon",
    mainClockTime: "#main-clock .clock-time",
  };

  /**
   * Initialise the clock component
   */
  constructor() {
    super();
  }

  /**
   * Import required fonts and icons for the clock display
   * @returns {Array<string>} Array of resource imports
   */
  imports() {
    return [];
  }

  /**
   * Define the style for the clock component using the current palette
   * @returns {string} CSS styles for the clock component
   */
  style() {
    return `
        .clock-container {
            display: flex;
            flex-direction: row;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            height: 100%;
            min-height: 32px;
        }

        .clock-time {
            white-space: nowrap;
            font: 700 9.5pt 'Roboto', sans-serif;
            font-variant-numeric: tabular-nums;
            color: ${CONFIG.palette.text};
            letter-spacing: .5px;
            margin: 0;
        }

        .clock-label {
            font: 500 9pt 'Roboto', sans-serif;
            color: ${CONFIG.palette.text};
            margin-right: 4px;
            letter-spacing: .5px;
            white-space: nowrap;
        }

        .clock-wrapper {
            display: flex;
            align-items: center;
            position: relative;
            height: 100%;
        }

        .clock-icon {
            width: 14px;
            height: 14px;
            margin-right: 5px;
            transform: translateY(-0.5px);
            flex-shrink: 0;
        }

        .clock-item {
            display: flex;
            align-items: center;
            height: 100%;
        }
    `;
  }

  /**
   * Render the clock icon and time template
   * @returns {string} HTML template for the clock component
   */
  template() {
    return `
        <div class="clock-container">
            <div class="clock-wrapper">
                <svg class="clock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9"></circle>
                    <polyline points="12 7 12 12 15 15"></polyline>
                </svg>
                <div id="main-clock" class="clock-item">
                    <p class="clock-time"></p>
                </div>
            </div>
            ${this.renderAdditionalClocks()}
        </div>
    `;
  }

  /**
   * Render additional clocks if configured
   * @returns {string} HTML for additional timezone clocks
   */
  renderAdditionalClocks() {
    if (!CONFIG.additionalClocks || !CONFIG.additionalClocks.length) {
      return '';
    }

    return CONFIG.additionalClocks.map((clock, index) => {
      return `
        <div class="clock-wrapper">
            <svg class="clock-icon additional-icon-${index}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9"></circle>
                <line x1="3.6" y1="9" x2="20.4" y2="9"></line>
                <line x1="3.6" y1="15" x2="20.4" y2="15"></line>
                <path d="M11.5 3a17 17 0 0 0 0 18"></path>
                <path d="M12.5 3a17 17 0 0 1 0 18"></path>
            </svg>
            <div id="additional-clock-${index}" class="clock-item">
                <span class="clock-label">${clock.label || clock.timezone}</span>
                <p class="clock-time"></p>
            </div>
        </div>
      `;
    }).join('');
  }

  /**
   * Set the icon colour based on the configuration
   * @returns {void}
   */
  setIconColor() {
    if (this.shadow) {
      const mainIcon = this.shadow.querySelector('.clock-icon:not([class*="additional-icon"])');
      if (mainIcon) {
        mainIcon.style.color = CONFIG.clock.icon_color;
      }

      if (CONFIG.additionalClocks && CONFIG.additionalClocks.length) {
        CONFIG.additionalClocks.forEach((clock, index) => {
          const additionalIcon = this.shadow.querySelector(`.additional-icon-${index}`);
          if (additionalIcon) {
            additionalIcon.style.color = clock.icon_color || CONFIG.clock.icon_color;
          }
        });
      }
    }
  }

  /**
   * Cache DOM references for clock time elements to avoid repeated queries
   */
  cacheElements() {
    this.mainClockEl = this.shadow.querySelector('#main-clock .clock-time');
    this.additionalClockEls = (CONFIG.additionalClocks || []).map((_, index) =>
      this.shadow.querySelector(`#additional-clock-${index} .clock-time`),
    );
  }

  /**
   * Determine whether any configured clock format displays seconds
   * @returns {boolean}
   */
  needsSecondPrecision() {
    const formats = [CONFIG.clock.format];
    if (CONFIG.additionalClocks && CONFIG.additionalClocks.length) {
      CONFIG.additionalClocks.forEach((c) => formats.push(c.format || CONFIG.clock.format));
    }
    return formats.some((fmt) => /[sSfcXz]/.test(fmt || ''));
  }

  /**
   * Update the displayed time using the configured format
   * @returns {void}
   */
  setTime() {
    if (!this.shadow) return;

    const date = new Date();
    if (this.mainClockEl) {
      this.mainClockEl.textContent = date.strftime(CONFIG.clock.format, CONFIG.clock.locale);
    }

    if (CONFIG.additionalClocks && CONFIG.additionalClocks.length) {
      CONFIG.additionalClocks.forEach((clock, index) => {
        const clockElement = this.additionalClockEls[index];
        if (clockElement) {
          const timezoneDate = clock.timezone ? Date.createWithTimezone(clock.timezone) : date;
          clockElement.textContent = timezoneDate.strftime(
            clock.format || CONFIG.clock.format,
            clock.locale || CONFIG.clock.locale,
          );
        }
      });
    }
  }

  /**
   * Schedule the next tick aligned to the next full second or minute,
   * avoiding drift and unnecessary wakeups when seconds are not displayed.
   * @returns {void}
   */
  scheduleNextTick() {
    clearTimeout(this.tickTimer);
    if (document.hidden) return;

    const interval = this.tickIntervalMs;
    const delay = interval - (Date.now() % interval);
    this.tickTimer = setTimeout(() => {
      this.setTime();
      this.scheduleNextTick();
    }, delay);
  }

  connectedCallback() {
    this.tickIntervalMs = this.needsSecondPrecision() ? 1000 : 60000;
    this.onVisibilityChange = () => {
      if (document.hidden) {
        clearTimeout(this.tickTimer);
      } else {
        this.setTime();
        this.scheduleNextTick();
      }
    };
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    this.render().then(() => {
      this.cacheElements();
      this.setTime();
      this.setIconColor();
      this.scheduleNextTick();
    });
  }

  disconnectedCallback() {
    clearTimeout(this.tickTimer);
    if (this.onVisibilityChange) {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
  }
}
