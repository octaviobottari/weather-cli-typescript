#!/usr/bin/env node

import { WeatherService } from './weatherService.js';
import { WeatherHistory } from './history.js';
import chalk from 'chalk';
import dotenv from 'dotenv';
import readline from 'readline';

// Load environment variables
dotenv.config();

// Create interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper to ask questions using Promise (so we can use async/await)
function askQuestion(question: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

// Requirement 3: RECURSIVE FUNCTION
async function askCity(weatherService: WeatherService, history: WeatherHistory): Promise<void> {
    // Base case will be when user types 'exit'
    const city = await askQuestion(chalk.cyan('\n🌆 Enter city name (or "exit" to quit, "summary" for stats): '));
    
    // Trim and lowercase for comparison
    const input = city.trim().toLowerCase();
    
    // Base case: exit
    if (input === 'exit') {
        console.log(chalk.yellow('\n👋 Goodbye! Thanks for checking the weather!\n'));
        console.log(chalk.green(history.getSummary()));
        rl.close();
        return;
    }
    
    // Show summary without exiting
    if (input === 'summary') {
        console.log(chalk.blue(history.getSummary()));
        // Recursive call - continue asking
        return askCity(weatherService, history);
    }
    
    // Show help
    if (input === 'help') {
        console.log(chalk.cyan('\n📖 COMMANDS:'));
        console.log('  - Type a city name (e.g., "London")');
        console.log('  - Type "summary" to see query history');
        console.log('  - Type "exit" to quit');
        return askCity(weatherService, history);
    }
    
    // Process the city weather
    console.log(chalk.yellow(`\n⏳ Fetching weather for ${city}...`));
    
    const weatherData = await weatherService.fetchWeather(city);
    
    if (weatherData) {
        // Add to history
        history.addCity(weatherData.city);
        
        // Requirement 6: Chalk for colored output
        console.log(chalk.green(weatherService.formatWeather(weatherData)));
        console.log(chalk.gray(`✓ Added ${weatherData.city} to history`));
    }
    
    // RECURSIVE CALL - function calls itself
    await askCity(weatherService, history);
}

// Main function
async function main() {
    console.log(chalk.bold.cyan('\n☁️  WEATHER CLI APP ☁️'));
    console.log(chalk.gray('═══════════════════════════'));
    console.log(chalk.white('Type "help" for commands\n'));
    
    const apiKey = process.env.API_KEY;
    
    if (!apiKey) {
        console.log(chalk.red('❌ Error: API_KEY not found in .env file'));
        console.log(chalk.yellow('Create a .env file with: API_KEY=your_openweather_api_key'));
        rl.close();
        return;
    }
    
    const weatherService = new WeatherService(apiKey);
    const history = new WeatherHistory();
    
    // Start the recursive prompt
    await askCity(weatherService, history);
}

// Run the app
main().catch(error => {
    console.error(chalk.red('Fatal error:'), error);
    rl.close();
});