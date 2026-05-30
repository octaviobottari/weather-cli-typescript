import axios from 'axios';
import { WeatherData, ApiResponse } from './types.js';

// Requirement 5: Class with OOP principles
export class WeatherService {
    private apiKey: string;
    private baseUrl: string = 'https://api.openweathermap.org/data/2.5/weather';

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    // Requirement 2: Function with typed parameters and return
    async fetchWeather(city: string): Promise<WeatherData | null> {
        try {
            // Requirement 6: External axios library
            const response = await axios.get<ApiResponse>(this.baseUrl, {
                params: {
                    q: city,
                    appid: this.apiKey,
                    units: 'metric'  // Celsius
                }
            });

            // Transform API response to our WeatherData type
            const weatherData: WeatherData = {
                city: response.data.name,
                temperature: response.data.main.temp,
                feelsLike: response.data.main.feels_like,
                humidity: response.data.main.humidity,
                description: response.data.weather[0].description,
                windSpeed: response.data.wind.speed
            };

            return weatherData;
        } catch (error) {
            // Stretch: Exception handling
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                console.log(`❌ City "${city}" not found. Please try again.`);
            } else {
                console.log(`❌ Network error. Check your internet connection.`);
            }
            return null;
        }
    }

    // Helper method to format output
    formatWeather(data: WeatherData): string {
        return `
┌─────────────────────────────────┐
│ 📍 ${data.city}                         │
├─────────────────────────────────┤
│ 🌡️  Temperature: ${data.temperature}°C    │
│ 🎯 Feels like:  ${data.feelsLike}°C       │
│ 💧 Humidity:    ${data.humidity}%         │
│ 🌬️  Wind speed: ${data.windSpeed} m/s     │
│ ☁️  Condition:  ${data.description}       │
└─────────────────────────────────┘
        `;
    }
}