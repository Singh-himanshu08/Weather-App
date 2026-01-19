
var API_KEY = '7c2771baaab02fdfa16db9effd7f3ea6';


function LoadWeatherData(){

    var cityName = document.getElementById("txtcity").value;



    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`)

    .then(function(response){

        return response.json();

    })


    .then(function(data){

         if (data.cod !== 200){
            document.getElementById("weathercards").style.display = "none";
            alert ("City Not Found!");
            return ;
         }

         document.getElementById("lblcity").textContent = data.name;

         document.getElementById("lblWeather").innerHTML = `${data.main.temp}&deg; C`;

         document.getElementById("lblDescription").innerHTML = data.weather[0].description.toUpperCase();

         document.getElementById("lblSunrise").innerHTML = data.sys.sunrise;

         document.getElementById("lblWind").innerHTML = data.wind.speed;

         document.getElementById("lblwindDeg").innerHTML = data.wind.deg;

         document.getElementById("lblCloud").innerHTML=data.clouds.all;

         document.getElementById("lblTimezone").innerHTML=data.timezone;

         document.getElementById("lblVisible").innerHTML=data.visibility;

         document.getElementById("lblPressure").innerHTML=data.main.pressure;

         document.getElementById("lblSealevel").innerHTML=data.main.sea_level;

    })

}



function SearchClick(){


    document.getElementById("weathercards").style.display = "block";

    LoadWeatherData();

}
