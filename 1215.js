const apiKey = "8fc482958194908a3a5cde3259564902"

const url = `https://api.openweathermap.org/data/2.5/weather?q=Seoul&appid=${apiKey}&units=metric`

async function getWeather() {
    const city = document.getElementById('city').value
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    const response = await fetch(url)
    const data = await response.json()

    console.log("도시명 :", data.name);
    console.log("현재 기온 :", data.main.temp, "도");
    console.log("체감 온도 :", data.main.feels_like, "도");
    console.log("현재 풍속 :", data.wind.speed, "m/s");
    console.log("현재 습도 :", data.main.humidity, "%");
    console.log("날씨 상태 :", data.weather[0].main);

}

getWeather()
