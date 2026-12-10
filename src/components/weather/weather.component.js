
// Weather component, shows the current temperature and a condition icon
class Weather extends Component {
  refs = {
    temperature: ".weather-temperature-value",
    condition: ".weather-condition-icon",
    scale: ".weather-temperature-scale",
  };

  // Weather condition mappings to inline SVG icons and colours
  forecasts = [
    {
      conditions: ["clouds", "mist", "haze", "smoke"],
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878"></path></svg>`,
      color: "cloudy",
    },
    {
      conditions: ["drizzle", "snow", "rain"],
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7"></path><path d="M11 13v2m0 3v2m4 -5v2m0 3v2"></path></svg>`,
      color: "cloudy",
    },
    {
      conditions: ["clear"],
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"></path></svg>`,
      color: "sunny",
    },
    {
      conditions: ["thunderstorm"],
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="13 3 13 10 19 10 11 21 11 14 5 14 13 3"></polyline></svg>`,
      color: "cloudy",
    },
  ];

  location;

  /**
   * Initialise the weather component
   */
  constructor() {
    super();

    this.setDependencies();
    this.setEvents();
  }

  /**
   * Set up event handlers for the component
   */
  setEvents() {
    this.onclick = this.swapScale;
  }

  /**
   * Configure component dependencies and initial state
   */
  setDependencies() {
    this.location = CONFIG.temperature.location;
    this.temperatureScale = CONFIG.temperature.scale;
    this.weatherForecast = new WeatherForecastClient(this.location, CONFIG.temperature.appId);
  }

  /**
   * Define required external resources
   * @returns {Array} Array of resource imports
   */
  imports() {
    return [];
  }

  /**
   * Generate CSS styles for the weather component
   * @returns {string} CSS style definitions
   */
  style() {
    return `
      .weather-icon {
          margin-right: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
      }

      .weather-temperature {
          font: 300 9pt 'Roboto', sans-serif;
          color: ${CONFIG.palette.text};
          white-space: nowrap;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
      }

      .weather-temperature:hover .weather-temperature-location {
          display: inline-block;
      }

      .weather-temperature-location {
          display: none;
          margin-right: 10px;
      }

      .weather-temperature-location {
          font-weight: 500;
      }

      .weather-temperature-value
      {
          font-weight: bold;
      }

      .weather-condition-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 16px;
          height: 16px;
      }

      .weather-condition-icon svg {
          width: 100%;
          height: 100%;
      }

      .weather-condition-icon.sunny {
          color: ${CONFIG.palette.yellow};
      }

      .weather-condition-icon.cloudy {
          color: ${CONFIG.palette.blue};
      }
    `;
  }

  /**
   * Generate the HTML template for the weather component
   * @returns {Promise<string>} HTML template string
   */
  async template() {
    return `
        <p class="+ weather-temperature">
            <span class="weather-icon"><span class="weather-condition-icon sunny">${this.forecasts[2].icon}</span></span>
            <span class="weather-temperature-location">${this.location}</span>
            <span class="weather-temperature-value">--</span>
            º<span class="weather-temperature-scale">${this.temperatureScale}</span>
        </p>`;
  }

  /**
   * Convert Fahrenheit to Celsius
   * @param {number} f Temperature in Fahrenheit
   * @returns {number} Temperature in Celsius
   */
  toC(f) {
    return Math.round(((f - 32) * 5) / 9);
  }

  /**
   * Convert Celsius to Fahrenheit
   * @param {number} c Temperature in Celsius
   * @returns {number} Temperature in Fahrenheit
   */
  toF(c) {
    return Math.round((c * 9) / 5 + 32);
  }

  /**
   * Toggle temperature scale between Celsius and Fahrenheit
   */
  swapScale() {
    this.temperatureScale = this.temperatureScale === "C" ? "F" : "C";

    CONFIG.temperature = {
      ...CONFIG.temperature,
      scale: this.temperatureScale,
    };

    this.setTemperature();
  }

  /**
   * Convert temperature to the currently selected scale
   * @param {number} temperature Temperature value in Celsius
   * @returns {number} Temperature in selected scale
   */
  convertScale(temperature) {
    if (this.temperatureScale === "F") return this.toF(temperature);

    return temperature;
  }

  /**
   * Fetch weather data and update display
   */
  async setWeather() {
    this.weather = await this.weatherForecast.getWeather();
    if (!this.weather) return;
    this.setTemperature();
  }

  /**
   * Update temperature and condition display elements
   */
  setTemperature() {
    if (!this.weather) return;
    const { temperature, condition } = this.weather;
    const { icon, color } = this.getForecast(condition);

    this.refs.temperature = this.convertScale(temperature);
    this.refs.condition = icon;
    this.refs.scale = this.temperatureScale;
    this.refs.condition.className = `weather-condition-icon ${color}`;
  }

  /**
   * Find matching forecast configuration for weather condition
   * @param {string} condition Weather condition from API
   * @returns {Object} Forecast configuration with icon and colour
   */
  getForecast(condition) {
    // Find matching forecast or fall back to first (cloudy)
    for (const forecast of this.forecasts) if (forecast.conditions.includes(condition)) return forecast;

    return this.forecasts[0];
  }

  /**
   * Component lifecycle method called when element is connected to DOM
   */
  async connectedCallback() {
    await this.render();
    await this.setWeather();
  }
}
