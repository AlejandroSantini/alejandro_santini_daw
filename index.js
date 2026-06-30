const boton = document.getElementById('btnClima');
const inputCiudad = document.getElementById('ciudad');
const textoEstado = document.getElementById('estado');
const windspeed = document.getElementById('windspeed'); 
const currentCity = document.getElementById('currentCity');
const currentWheader = document.getElementById('currentWheader');
const temperature = document.getElementById('temperature');

boton.addEventListener('click', () => {
    const ciudadIngresada = inputCiudad.value.trim();

    if (ciudadIngresada === '') {
        alert('Por favor, ingresa una ciudad');
        return;
    }

    obtenerClima(ciudadIngresada);
});

async function obtenerClima(ciudad) {
  try {
    textoEstado.textContent = `Consultando...`;
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ciudad}&count=1`);
    
    if (!geoResponse.ok) {
        textoEstado.textContent = 'Ocurrió un error al obtener geocoding.'
    }
    
    const geoData = await geoResponse.json();

    if (geoData.results && geoData.results.length > 0) {
        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        const forecastResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        
        if (!forecastResponse.ok) {
            textoEstado.textContent = 'Ocurrió un error al obtener forecast.'
        }
        
        const forecastData = await forecastResponse.json();
        textoEstado.textContent = `Resultados encontrados:`;

        currentCity.textContent = `Ciudad: ${ciudad}`;
        currentWheader.textContent = `Codigo de clima: ${forecastData.current_weather.weathercode}`;
        windspeed.textContent = `Velocidad del viento: ${forecastData.current_weather.windspeed}`;
        temperature.textContent = `Temperatura actual: ${forecastData.current_weather.temperature} C°`;

    } else {
        textoEstado.textContent = 'No se encontraron resultados para la ciudad especificada.'
    }

  } catch (error) {
        textoEstado.textContent = 'Ocurrió un error al obtener la información.'
  }
}