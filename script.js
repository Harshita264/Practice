let searchBtn = document.getElementById('searchBtn')
let cityInput = document.getElementById('cityInput')
let result = document.getElementById('result')

searchBtn.addEventListener('click', async function() {
    let city=cityInput.value;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=db60b568ac814f07e6994e2c94324dbb`;
        try{
            const response = await fetch(url);
            if(!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const data = await response.json();
            console.log(data);
            let temp = Math.round(data.main.temp - 273.15)
            result.textContent = `${data.name} ${temp}°C ${data.weather[0].description}`
        } catch (error) {
            console.error(error.message);
        }
})