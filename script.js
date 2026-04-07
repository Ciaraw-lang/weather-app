async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const apiKey = "d935330927e1ded156e7b6c2ba8b0f43";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
          document.getElementById('cityName').innerText = data.name;
          document.getElementById('tempDisplay').innerText = data.main.temp + "°C";    
      } else {
          console.log("API Error:", data.message);
      }
  } catch (error) {
      console.log("Network Error:", error);
  }

}
getWeather();
  