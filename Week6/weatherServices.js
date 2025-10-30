class WeatherService {
    constructor() {
        this.apiKey = process.env.WEATHER_API_KEY;
        this.baseUrl = 'https://api.weatherapi.com/v1';
    }

    async getWeatherData(location) {
        try {
            const validLocation = this.validateLocation(location);
            const response = await fetch(
                `${this.baseUrl}/current.json?key=${this.apiKey}&q=${validLocation}`
            );
            
            if (!response.ok) {
                throw new Error(`API request failed: ${response.statusText}`);
            }
            
            const data = await response.json();
            return this.formatWeatherData(data);
        } catch (error) {
            console.error('Weather data fetch failed:', error);
            throw new Error('Failed to fetch weather data');
        }
    }

    formatWeatherData(data) {
        if (!data || !data.current) {
            throw new Error('Invalid weather data format');
        }

        return {
            location: data.location.name,
            temperature: data.current.temp_c,
            condition: data.current.condition.text,
            humidity: data.current.humidity,
            windSpeed: data.current.wind_kph,
            lastUpdated: new Date().toISOString()
        };
    }

    validateLocation(location) {
        if (!location || typeof location !== 'string') {
            throw new Error('Invalid location provided');
        }
        return location.trim().replace(/[^\w\s-]/g, '');
    }
}

module.exports = WeatherService;