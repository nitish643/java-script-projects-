const p=document.getElementsByTagName('p');
let timer=0;
let startTimer=0;
let elapsedTime=0;
let isrunning=false;

document.getElementById("start").onclick = function() {
    if(!isrunning){
        startTimer=Date.now()-elapsedTime;
        timer=setInterval(update,10);

        isrunning=true;
    }
}

document.getElementById("stop").onclick = function() {
    clearInterval(timer);
    elapsedTime=Date.now()-startTimer;
    isrunning=false;
}

document.getElementById("reset").onclick = function () {
  clearInterval(timer);
  timer = 0;
  startTimer = 0;
  elapsedTime = 0;
  isRunning = false;
  p[0].textContent = "00:00:00.00";     //here p is called by tagname so it returns array, so we use p[0] to access first p tag
}; 

function update(){
    const currentTimer=Date.now();
    elapsedTime=currentTimer-startTimer;

    let hours=Math.floor(elapsedTime/(1000*60*60));
    let minutes=Math.floor((elapsedTime/(1000*60)%60));
    let seconds=Math.floor((elapsedTime/(1000)%60));
    let milliseconds=Math.floor((elapsedTime%1000/10));

    hours=String(hours).padStart(2,0);
    minutes=String(minutes).padStart(2,0);
    seconds=String(seconds).padStart(2,0);
    milliseconds=String(milliseconds).padStart(2,0);
    p[0].textContent=`${hours}:${minutes}:${seconds}.${milliseconds}`;
}
