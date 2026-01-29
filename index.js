const form = document.getElementById("form");
const latitudeInput = document.getElementById("latitude");
const longitudeInput = document.getElementById("longitude");
const resultContainer  = document.getElementById("result");
const aqiResult = document.getElementById("aqi");
const coResult = document.getElementById("co");
const no2Result = document.getElementById("no2");
const o3Result = document.getElementById("o3");
const pm2Result = document.getElementById("pm2");
const pm10Result = document.getElementById("pm10");
const so2Result = document.getElementById("so2");
const errorMessage = document.getElementById("errorMessage");
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
  resultContainer.style.display = "none";
}


form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const latitude = latitudeInput.value;
    const longitude = longitudeInput.value;
    const url = `https://air-quality.p.rapidapi.com/history/airquality?lon=${longitude}&lat=${latitude}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'YOUR RAPID API KEY',
		'x-rapidapi-host': 'air-quality.p.rapidapi.com'
	}
};
fetch(url, options)
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to fetch air quality data");
    }
    return response.json();
  })
  .then(result => {
    console.log(result);

    // ❌ No data from API
    if (!result.data || result.data.length === 0) {
      showError("No air quality data found for this location");
      return;
    }

    // ✅ SUCCESS
    const readings = result.data[0];

    errorMessage.style.display = "none"; // hide error

    aqiResult.textContent = readings.aqi;
    coResult.textContent = readings.co;
    no2Result.textContent = readings.no2;
    pm2Result.textContent = readings.pm2;
    o3Result.textContent = readings.o3;
    pm10Result.textContent = readings.pm10;
    so2Result.textContent = readings.so2;

    resultContainer.style.display = "flex";
  })
  .catch(error => {
    console.error(error);
    showError("Something went wrong. Please try again later.");
  });
  });