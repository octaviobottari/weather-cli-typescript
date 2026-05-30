// Requirement 4: Array methods - map, filter, reduce
export class WeatherHistory {
    private cities: string[] = [];

    addCity(city: string): void {
        this.cities.push(city);
    }

    getUniqueCities(): string[] {
        // Using filter to remove duplicates
        return this.cities.filter((city, index, self) => 
            self.indexOf(city) === index
        );
    }

    getSummary(): string {
        const uniqueCities = this.getUniqueCities();
        
        // Using map to format
        const cityList = uniqueCities.map(city => `  - ${city}`).join('\n');
        
        // Using reduce to count total queries (including duplicates)
        const totalQueries = this.cities.reduce((count) => count + 1, 0);
        
        return `
📊 WEATHER SUMMARY
═══════════════════════════════
🔍 Total cities queried: ${totalQueries}
🌟 Unique cities: ${uniqueCities.length}
${uniqueCities.length > 0 ? '\n📝 Cities checked:\n' + cityList : '   (none yet)'}
        `;
    }

    clear(): void {
        this.cities = [];
    }
}