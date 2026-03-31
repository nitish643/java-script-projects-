const gamecontainer = document.querySelector('#gamecontainer');
const ctxt = gamecontainer.getContext('2d');
//In JavaScript, the getContext() method is used with an HTML 
// <canvas> element to retrieve a rendering context, 
// which is an object providing the methods and 
// properties necessary for drawing graphics on that canvas.
//canvas is a HTML element that allows you to draw graphics using JavaScript.
const gamescore = document.querySelector('#gamescore');
const restart = document.getElementById('restart');
const containerwidth = gamecontainer.width;
const containerheight = gamecontainer.height;
const boardBackground = 'yellow';
const sankeColor = 'green';
const snakeBorder = 'greenyellow';
const snakeFood = 'red';
const unitSize = 30;
let running = false;
let xvelocity = unitSize;
let yvelocity = 0;
let xfood;
let yfood;
let score = 0;
let snake = [
    { x: unitSize * 4, y: 0 },
    { x: unitSize * 3, y: 0 },
    { x: unitSize * 2, y: 0 },
    { x: unitSize, y: 0 },
    { x: 0, y: 0 }
];
window.addEventListener('keydown', redirectsnakemove);
restart.addEventListener('click', restartgame);
startgame();
function startgame() {
    running = true;
    gamescore.textContent = score;
    buildfood();
    showfood();
    nextstep();

}

function nextstep() {
    if (running) {
        setTimeout(() => {
            clearcontainer();
            showfood();
            movesnake();
            showsnake();
            gameover();
            nextstep();
        }, 200);
    }
    else{
        endgame();
    }
}

function clearcontainer() {
    ctxt.fillStyle = boardBackground;
    ctxt.fillRect(0, 0, containerwidth, containerheight);
}

function buildfood() {
    function eatfood(min, max) {
        const rand = Math.round((Math.random() * (max - min) + min) / unitSize) * unitSize;
        return rand;
    }
    xfood = eatfood(0, containerwidth - unitSize);
    yfood = eatfood(0, containerheight - unitSize);
}

function showfood() {
    ctxt.fillStyle = snakeFood;
    ctxt.fillRect(xfood, yfood, unitSize, unitSize);
}

function movesnake() {
    const snakehead={x:snake[0].x+xvelocity,y:snake[0].y+yvelocity};
    snake.unshift(snakehead);
    if(snake[0].x==xfood && snake[0].y==yfood){
        score+=1;
        gamescore.textContent=`points:${score}`;
        buildfood();
    }//unshift() method adds one or more elements to the beginning of an array and returns the new length of the array.
    else{
        snake.pop();
    }
}

function showsnake() {
    ctxt.fillStyle = sankeColor;
    ctxt.strokeStyle = snakeBorder;
    snake.forEach(snakepart=>{
        ctxt.fillRect(snakepart.x, snakepart.y, unitSize, unitSize);
        ctxt.strokeRect(snakepart.x, snakepart.y, unitSize, unitSize);
    })
}

function redirectsnakemove(event) {
    const keypressed = event.keyCode;//returns the Unicode value of the key that triggered the event.
    const goingup = yvelocity === -unitSize;
    const goingdown = yvelocity === unitSize;
    const goingleft = xvelocity === -unitSize;
    const goingright = xvelocity === unitSize;
    switch (true) {
        case (keypressed === 37 && !goingright):
            xvelocity = -unitSize;  
            yvelocity = 0;
            break;
        case (keypressed === 38 && !goingdown):
            xvelocity = 0;
            yvelocity = -unitSize;
            break;
        case (keypressed === 39 && !goingleft):
            xvelocity = unitSize;
            yvelocity = 0;
            break;
        case (keypressed === 40 && !goingup):
            xvelocity = 0;
            yvelocity = unitSize;
            break;
    }
}

function gameover() {
    switch (true) {
        case(snake[0].x<0):
        running=false;
        break;
    case(snake[0].x>=containerwidth):
        running=false;
        break;
    case(snake[0].y<0):
        running=false;
        break;
    case(snake[0].y>=containerheight):
        running=false;
        break;
}
for(let i=1;i<snake.length;i++){
    if(snake[i].x==snake[0].x && snake[i].y==snake[0].y){
        running=false;
    }
}
}

function endgame() {
    ctxt.font = '50px MV Boli';
    ctxt.fillStyle = 'black';
    ctxt.textAlign = 'center';
    ctxt.fillText('Game Over', containerwidth / 2, containerheight / 2);
    gamescore.textContent=`final score:${score}`;
}

function restartgame() {
    score = 0;
    xvelocity = unitSize;
    yvelocity = 0;
    snake = [
        { x: unitSize * 4, y: 0 },
        { x: unitSize * 3, y: 0 },
        { x: unitSize * 2, y: 0 },
        { x: unitSize, y: 0 },
        { x: 0, y: 0 }
    ];
    startgame();
}