const weatherdata=document.querySelector('.weatherdata');
const city=document.querySelector('.city');
const datadetails=document.querySelector('.datadetails');
const  apikey='013639c50e2768bbe5ed195303aa4d28';

weatherdata.addEventListener('submit',async event=>{
    event.preventDefault();
    const cityname=city.value;
    if(cityname){
        try{
            const weatherdetails=await getweatherdata(cityname);
            displayweatherdetails(weatherdetails);
        }
        catch(error){
            console.error(error);
            displayerror(error.message);
        }
    }
    else{
        displayerror('please enter a city name!');
    }

})

async function getweatherdata(cityname){
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${apikey}`;
    const response= await fetch(apiurl);
    console.log(response);

    if(!response.ok){
        throw new Error('city not found');
    }
    
    return await response.json();
}

function displayweatherdetails(datainfo){

    const {name:city,
        main:{temp,humidity},
        weather:[{description,id}]
    } = datainfo;

    datadetails.textContent='';
    datadetails.style.display='flex';

    const displaycity=document.createElement('h1');
    const displaytemp=document.createElement('p');
    const displayhumidity=document.createElement('p');
    const displaydescription=document.createElement('p');
    const displayweatherimg=document.createElement('p');

    displaycity.textContent=city;
    displaytemp.textContent=`${(temp-273.15).toFixed(1)}°C`;
    displayhumidity.textContent=`Humidity: ${humidity}%`;
    displaydescription.textContent=description;
    displayweatherimg.textContent=getweatherimg(id);

    displaycity.classList.add('displaycity');
    displaytemp.classList.add('displaytemp');
    displayhumidity.classList.add('displayhumidity');
    displaydescription.classList.add('weatherdesc');
    displayweatherimg.classList.add('weatherimg');

    datadetails.appendChild(displaycity);
    datadetails.appendChild(displaytemp);
    datadetails.appendChild(displayhumidity);
    datadetails.appendChild(displaydescription);
    datadetails.appendChild(displayweatherimg);
    datadetails.style.display='block';


}

function getweatherimg(weatherid){
    switch(true){
    case weatherid>=200 && weatherid<300:return '⛈️';
    case weatherid>=300 && weatherid<400:return '🌧️';
    case weatherid>=500 && weatherid<600:return '🌦️';
    case weatherid>=600 && weatherid<700:return '❄️';
    case weatherid>=700 && weatherid<800:return '🌫️';
    case weatherid===800:return '☀️';
    case weatherid>800 && weatherid<900:return '☁️';
    default:return '🌍';
    }
}

function displayerror(message){
    const nocityname=document.createElement('p');
    nocityname.classList.add('nocityname');
    nocityname.textContent=message;

    datadetails.textContent='';
    datadetails.appendChild(nocityname);
    datadetails.style.display='block';
}