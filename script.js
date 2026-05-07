// script.js

// Dummy function to simulate fetching weather data
async function getWeather() {
    // In a real app, you would fetch data from a weather API
    // For now, we'll return some static data for Miami
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
    return {
        city: "Miami",
        temperature: "85°F",
        condition: "Sunny",
        humidity: "70%",
        wind: "10 mph"
    };
}

document.addEventListener('DOMContentLoaded', async () => {
    const weatherInfoDiv = document.getElementById('weather-info');
    if (weatherInfoDiv) {
        try {
            const weatherData = await getWeather();
            weatherInfoDiv.innerHTML = `
                <h2>${weatherData.city} Weather</h2>
                <p>Temperature: ${weatherData.temperature}</p>
                <p>Condition: ${weatherData.condition}</p>
                <p>Humidity: ${weatherData.humidity}</p>
                <p>Wind: ${weatherData.wind}</p>
            `;
        } catch (error) {
            console.error("Failed to fetch weather data:", error);
            weatherInfoDiv.innerHTML = "<p>Could not load weather data. Please try again later.</p>";
        }
    }
});