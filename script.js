        const API_KEY = '7252aab01e0d44929c4110500250504';
        
        const cityInput = document.getElementById('city-input');
        const searchBtn = document.getElementById('search-btn');
        const errorMessage = document.getElementById('error-message');
        const weatherInfo = document.getElementById('weather-info');

        const locationElement = document.getElementById('location');
        const dateElement = document.getElementById('date');
        const tempElement = document.getElementById('temp');
        const weatherMainElement = document.getElementById('weather-main');
        const weatherIconElement = document.getElementById('weather-icon');
        const humidityElement = document.getElementById('humidity');
        const windElement = document.getElementById('wind');
        const feelsLikeElement = document.getElementById('feels-like');
        
        document.addEventListener('DOMContentLoaded', () => {
            fetchWeather('lucknow');
        });
        
        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                fetchWeather(city);
            }
        });
        
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = cityInput.value.trim();
                if (city) {
                    fetchWeather(city);
                }
            }
        });

        async function fetchWeather(city) {
            try {
                const response = await fetch(
                    `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
                );
                
                if (!response.ok) {
                    throw new Error('City not found');
                }
                
                const data = await response.json();
                displayWeather(data);
                errorMessage.style.display = 'none';
                weatherInfo.style.display = 'block';
            } catch (error) {
                console.error('Error fetching weather data:', error);
                weatherInfo.style.display = 'none';
                errorMessage.style.display = 'block';
            }
        }
        
        function displayWeather(data) {
            locationElement.textContent = `${data.location.name}, ${data.location.country}`;
            dateElement.textContent = formatDate(data.location.localtime);
            
            tempElement.textContent = data.current.temp_c;
            weatherMainElement.textContent = data.current.condition.text;
            
            weatherIconElement.src = `https:${data.current.condition.icon}`;
            weatherIconElement.style.display = 'block';
            
            humidityElement.textContent = `${data.current.humidity}%`;
            windElement.textContent = `${data.current.wind_kph} km/h`;
            feelsLikeElement.textContent = `${data.current.feelslike_c}°C`;
        }
        
        function formatDate(dateString) {
            const date = new Date(dateString);
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            
            const dayName = days[date.getDay()];
            const monthName = months[date.getMonth()];
            const day = date.getDate();
            const year = date.getFullYear();
            const hours = date.getHours().toString().padStart(2, '0');
            const minutes = date.getMinutes().toString().padStart(2, '0');
            
            return `${dayName}, ${monthName} ${day}, ${year} ${hours}:${minutes}`;
        }