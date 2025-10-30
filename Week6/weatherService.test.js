const WeatherService = require('./weatherServices');

describe('WeatherService', () => {
    let weatherService;

    beforeEach(() => {
        weatherService = new WeatherService();
        global.fetch = jest.fn();
    });

    test('should validate location correctly', () => {
        expect(() => weatherService.validateLocation('')).toThrow('Invalid location provided');
        expect(() => weatherService.validateLocation(null)).toThrow('Invalid location provided');
        expect(weatherService.validateLocation('London')).toBe('London');
        expect(weatherService.validateLocation('New York')).toBe('New York');
    });

    test('should format weather data correctly', () => {
        const mockData = {
            location: { name: 'London' },
            current: {
                temp_c: 20,
                condition: { text: 'Sunny' },
                humidity: 65,
                wind_kph: 15
            }
        };

        const formatted = weatherService.formatWeatherData(mockData);
        expect(formatted).toEqual({
            location: 'London',
            temperature: 20,
            condition: 'Sunny',
            humidity: 65,
            windSpeed: 15,
            lastUpdated: expect.any(String)
        });
    });

    test('should handle API errors gracefully', async () => {
        global.fetch.mockRejectedValue(new Error('API Error'));
        await expect(weatherService.getWeatherData('London')).rejects.toThrow('Failed to fetch weather data');
    });
});