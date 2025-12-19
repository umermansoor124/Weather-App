let weather_URL = "e6cc52d6a8892e03e06e14baee3560d1";

const searchbtn = document.getElementById("searchbtn");
const cityInput = document.getElementById("cityinput")
const result = document.getElementById("result")



searchbtn.addEventListener("click", () => {
    const city = cityInput.value;
    console.log("city = ", city);
    if (city === "") {
        alert("Enter Your City Name");
        return;
    }
    getweather(city);
});

const getweather = async (city) => {
    try {
        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weather_URL}&units=metric`;
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error("City Not Found");
        }
        const data = await response.json()
        showweather(data)
    } catch (err) {
        result.innerHTML = `<p>${err.message}</p>`
    }
}

const showweather = (data) => {
    const weathertype = data.weather[0].main;
    let bgimg = "";
    let bgColor = "";
    console.log("weathertype = ", weathertype);

    if (weathertype === "Clear") {
        bgimg = `url("https://4kwallpapers.com/images/walls/thumbs_3t/12792.jpg")`
    } else if (weathertype === "Clouds") {
        bgimg = `url("https://4kwallpapers.com/images/walls/thumbs_3t/9773.jpg")`
    } else if (weathertype === "Rain") {
        bgimg = `url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIzn9LjreakF4MBJ0A8m6S0CAxS_1p_5bK1Q&s")`
    } else if (weathertype === "Snow") {
        bgimg = `url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMrqDMAhe_OJQGyDyku8TBFFrv711xEpjvTA&s")`
    } else if (weathertype === "Mist" || weathertype === "Fog" || weathertype === "Haze") {
        bgimg = `url("https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1950&q=80")`;
    } else {
        bgColor = "linear-gradient(to right, #83a4d4, #b6fbff)";
    }


    if (bgimg !== "") {
        document.body.style.background = bgimg;
    } else {
        document.body.style.background = bgColor;
    }



    document.body.style.background = bgColor;
    document.body.style.background = bgimg;
    document.body.style.backgroundRepeat = "no-repeat"
    document.body.style.backgroundPosition = "center"
    document.body.style.backgroundSize = "cover"


    result.innerHTML = `
<h2>${data.name}, ${data.sys.country}</h2>
<br>
<p> Temperature : ${data.main.temp}°C</p>
<br>
<p> Weather : ${data.weather[0].main}</p>
<br>
<p> Humidity : ${data.main.humidity}%</p>
<br>
<p> Wind : ${data.wind.speed} m/s</p>
`
}