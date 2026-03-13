const searchButton = document.getElementById('search-btn');
const cityName = document.getElementById('city-input');

function getWeather(){
   fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName.value}&appid=e2421f79ac57251ed66525e34caae514&units=metric`)
  .then(res => res.json())    
  .then(data => {
    if(data.cod === '404'){
      document.getElementById('error-msg').classList.remove('hidden');
      document.querySelector('.card').classList.add('hidden');
      
    }
    else{ 
     

    document.getElementById('city-name').innerText=data.name;
    document.getElementById('temperature').innerText = data.main.temp + "°C";
    document.getElementById('humidity').innerText= "Humidity : " + data.main.humidity + "%";
    document.getElementById('description').innerText=data.weather[0].description;
    
    document.getElementById('weather-icon').src=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    
    document.querySelector('.card').classList.remove('hidden');
    document.getElementById('error-msg').classList.add('hidden');
    }
    
    
  })
cityName.value='';
}

searchButton.addEventListener('click', () =>{
  getWeather();
});

cityName.addEventListener('keydown', (event)=>{
  if(event.key === 'Enter'){
    getWeather();
  }
});