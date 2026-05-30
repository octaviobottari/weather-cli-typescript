# Weather CLI App - TypeScript

## Description
A command-line weather application built with TypeScript that fetches real-time weather data from OpenWeatherMap API.

## Requirements Met

| Requirement | Implementation |
|-------------|----------------|
| Variables & Data Types | TypeScript interfaces (`WeatherData`, `ApiResponse`) |
| Functions | `fetchWeather()`, `formatWeather()`, `askCity()` with typed params |
| Recursion | `askCity()` calls itself after each query |
| Array Methods | `.filter()`, `.map()`, `.reduce()` in `WeatherHistory` class |
| Classes | `WeatherService` and `WeatherHistory` classes |
| External Library | axios, chalk, dotenv |

## Installation

```bash
git clone <your-repo-url>
cd weather-cli
npm install
npm run build