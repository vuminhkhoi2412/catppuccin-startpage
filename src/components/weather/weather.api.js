/**
 * WeatherForecastClient fetches and parses weather data for a given location
 * using the free, keyless Open-Meteo API with localStorage caching.
 */
class WeatherForecastClient {
  static CACHE_TTL_MS = 15 * 60 * 1000;

  /**
   * Create a new WeatherForecastClient instance
   * @param {string} location - City or place name to fetch weather for
   */
  constructor(location) {
    this.location = (location || "").trim();
  }

  /**
   * Map Open-Meteo WMO weather interpretation codes to component condition keys
   * @param {number} code - WMO weather code
   * @returns {string}
   */
  static mapWmoCode(code) {
    if (code === 0 || code === 1) return "clear";
    if (code >= 95) return "thunderstorm";
    if ((code >= 51 && code <= 67) || (code >= 71 && code <= 86)) return "rain";
    return "clouds";
  }

  /**
   * Read JSON safely from localStorage
   * @param {string} key
   * @returns {Object|null}
   */
  static readCache(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /**
   * Write JSON safely to localStorage
   * @param {string} key
   * @param {Object} value
   */
  static writeCache(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  /**
   * Resolve latitude and longitude for this.location via Open-Meteo Geocoding API
   * @returns {Promise<{latitude: number, longitude: number} | null>}
   */
  async getCoordinates() {
    const geoKey = `weather_geo:${this.location.toLowerCase()}`;
    const cached = WeatherForecastClient.readCache(geoKey);
    if (cached && typeof cached.latitude === "number" && typeof cached.longitude === "number") {
      return cached;
    }

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(this.location)}&count=1&language=en&format=json`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`);
    const data = await res.json();
    const match = data.results && data.results[0];
    if (!match) return null;

    const coords = { latitude: match.latitude, longitude: match.longitude };
    WeatherForecastClient.writeCache(geoKey, coords);
    return coords;
  }

  /**
   * Fetch and return the current weather for the configured location
   * @returns {Promise<{temperature: number, condition: string} | null>}
   */
  async getWeather() {
    if (!this.location) return null;

    const cacheKey = `weather_data:${this.location.toLowerCase()}`;
    const cached = WeatherForecastClient.readCache(cacheKey);
    if (cached && Date.now() - cached.timestamp < WeatherForecastClient.CACHE_TTL_MS) {
      return { temperature: cached.temperature, condition: cached.condition };
    }

    try {
      const coords = await this.getCoordinates();
      if (!coords) return null;

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,weather_code&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Weather API failed: ${res.status}`);
      const data = await res.json();

      const temperature = Math.round(data.current.temperature_2m);
      const condition = WeatherForecastClient.mapWmoCode(data.current.weather_code);

      WeatherForecastClient.writeCache(cacheKey, {
        temperature,
        condition,
        timestamp: Date.now(),
      });

      return { temperature, condition };
    } catch (err) {
      console.warn("Weather API returned an error:", err);
      return cached ? { temperature: cached.temperature, condition: cached.condition } : null;
    }
  }
}
