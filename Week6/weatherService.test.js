const WeatherService = require('./weatherServices');

describe('WeatherService', () => {
    let weatherService;

    beforeEach(() => {
        weatherService = new WeatherService();
        global.fetch = jest.fn();
    });

    afterEach(() => {
        jest.resetAllMocks();
        delete global.fetch;
    });

    test('should validate location correctly', () => {
        expect(() => weatherService.validateLocation('')).toThrow('Invalid location provided');
        expect(() => weatherService.validateLocation(null)).toThrow('Invalid location provided');
        expect(weatherService.validateLocation('London')).toBe('London');
        expect(weatherService.validateLocation('New York')).toBe('New York');
    });

    test('validateLocation should trim and sanitize special characters', () => {
        expect(weatherService.validateLocation('  New York!@#  ')).toBe('New York');
        expect(weatherService.validateLocation('São Paulo')).toBe('So Paulo'); // punctuation removed by regex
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

    test('formatWeatherData should throw on invalid data', () => {
        expect(() => weatherService.formatWeatherData(null)).toThrow('Invalid weather data format');
        expect(() => weatherService.formatWeatherData({})).toThrow('Invalid weather data format');
    });

    test('getWeatherData should return formatted data on success', async () => {
        const mockData = {
            location: { name: 'Paris' },
            current: {
                temp_c: 10,
                condition: { text: 'Cloudy' },
                humidity: 80,
                wind_kph: 5
            }
        };

        global.fetch.mockResolvedValue({
            ok: true,
            json: async () => mockData
        });

        const result = await weatherService.getWeatherData('Paris');
        expect(result).toMatchObject({
            location: 'Paris',
            temperature: 10,
            condition: 'Cloudy',
            humidity: 80,
            windSpeed: 5
        });
    });

    test('getWeatherData should throw when fetch rejects', async () => {
        global.fetch.mockRejectedValue(new Error('Network failure'));
        await expect(weatherService.getWeatherData('London')).rejects.toThrow('Failed to fetch weather data');
    });

    test('getWeatherData should throw when response is not ok', async () => {
        global.fetch.mockResolvedValue({
            ok: false,
            statusText: 'Not Found'
        });
        await expect(weatherService.getWeatherData('UnknownCity')).rejects.toThrow('Failed to fetch weather data');
    });
});