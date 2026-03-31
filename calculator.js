const display=document.getElementById('display');

function appendDisplay(input){
    display.value+=input
}

function clearDisplay(){
    display.value='';
}

function calculate(){
    try{
        display.value=eval(display.value);
        if(display.value=="Infinity"){
            display.value='Zero Error';
        }
    }
    catch{
        display.value='Error';
    }
}