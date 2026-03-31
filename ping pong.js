const gamecontainer = document.querySelector('#gamecontainer');
const ctxt = gamecontainer.getContext('2d');
const gamescore = document.getElementById('gamescore');
const restart = document.getElementById('gamerestart');
const containerwidth = gamecontainer.width;
const containerheight = gamecontainer.height;
const containercolor = 'green';
const paddleacolor = 'blue';
const paddlebcolor = 'red';
const paddlebordercolor = 'black';
const ballcolor = 'white';
const ballbordercolor = 'black';
const ballradius = 12.5;
const paddlespeed = 50;
let xball = containerwidth / 2;
let yball = containerheight / 2;
let xballdirection = 0;
let yballdirection = 0;
let ballspeed = 1;
let playerascore = 0;
let playerbscore = 0;
let gametimer = null;
let paddlea = {
    width: 25,
    height: 100,
    x: 0,
    y: 0
};
let paddleb = {
    width: 25,
    height: 100,
    x: containerwidth - 25,
    y: containerheight - 100
};
window.addEventListener('keydown', redirectballmove);
restart.addEventListener('click', restartgame);
startgame();

function startgame() {
    createball();
    nextstep();
}
function nextstep() {
    gametimer = setTimeout(() => {
        clearcontainer();
        showpaddles();
        showball(xball, yball);
        moveball();
        ballcollisions();
        nextstep();
    }, 15);
}
function clearcontainer() {
    ctxt.fillStyle = containercolor;
    ctxt.fillRect(0, 0, containerwidth, containerheight);
}
function showpaddles() {
    ctxt.strokeStyle = paddlebordercolor;
    ctxt.fillStyle = paddleacolor;
    ctxt.fillRect(paddlea.x, paddlea.y, paddlea.width, paddlea.height);
    ctxt.strokeRect(paddlea.x, paddlea.y, paddlea.width, paddlea.height);

    ctxt.fillStyle = paddlebcolor;
    ctxt.fillRect(paddleb.x, paddleb.y, paddleb.width, paddleb.height);
    ctxt.strokeRect(paddleb.x, paddleb.y, paddleb.width, paddleb.height);
}
function createball() {
    xball = containerwidth / 2;
    yball = containerheight / 2;
    ballspeed = 1;
    if (Math.round(Math.random()) == 1) {
        xballdirection = 1;
    }
    else {
        xballdirection = -1;
    }
    if (Math.round(Math.random()) == 1) {
        yballdirection = 1;
    }
    else {
        yballdirection = -1;
    }

}
function showball(xball, yball) {
    ctxt.fillStyle = ballcolor;
    ctxt.strokeStyle = ballbordercolor;
    ctxt.beginPath();
    ctxt.arc(xball, yball, ballradius, 0, Math.PI * 2);
    ctxt.fill();
    ctxt.stroke();
}
function moveball() {
    xball += xballdirection * ballspeed;
    yball += yballdirection * ballspeed;
}
function redirectballmove(event) {
    const keypressed = event.keyCode;
    const uppaddlea = 87;
    const downpaddlea = 83;
    const uppaddleb = 38;
    const downpaddleb = 40;
    switch (keypressed) {
        case uppaddlea:
            if (paddlea.y > 0) {
                paddlea.y -= paddlespeed;
            }
            break;
        case downpaddlea:
            if (paddlea.y < containerheight - paddlea.height) {
                paddlea.y += paddlespeed;
            }
            break;
        case uppaddleb:
            if (paddleb.y > 0) {
                paddleb.y -= paddlespeed;
            }
            break;
        case downpaddleb:
            if (paddleb.y < containerheight - paddleb.height) {
                paddleb.y += paddlespeed;
            }
            break;
    }
}
function ballcollisions() {
    if (yball <= 0 + ballradius) {
        yballdirection *= -1;
    }
    if (yball >= containerheight - ballradius) {
        yballdirection *= -1;
    }
    if (xball <= 0) {
        playerbscore++;
        gamescores();
        createball();
        return;
    }
    if (xball >= containerwidth) {
        playerascore++;
        gamescores();
        createball();
        return;
    }
    if (xball <= paddlea.x + paddlea.width + ballradius) {
        if (yball > paddlea.y && yball < paddlea.y + paddlea.height) {
            xball = (paddlea.x + paddlea.width) + ballradius;
            xballdirection *= -1;
            ballspeed++;
        }
    }

    if (xball >= paddleb.x - ballradius && xball <= paddleb.x + paddleb.width + ballradius) {
        if (yball > paddleb.y && yball < paddleb.y + paddleb.height) {
            xball = (paddleb.x - ballradius);
            xballdirection *= -1;
            ballspeed++;
        }
    }

}
function gamescores() {
    gamescore.textContent = `${playerascore} : ${playerbscore}`;
}
function restartgame() {
    clearTimeout(gametimer);
    playerascore = 0;
    playerbscore = 0;
    paddlea = {
        width: 25,
        height: 100,
        x: 0,
        y: 0
    };
    paddleb = {
        width: 25,
        height: 100,
        x: containerwidth - 25,
        y: containerheight - 100
    };
    ballspeed = 1;
    xball = containerwidth / 2;
    yball = containerheight / 2;
    xballdirection = 0;
    yballdirection = 0;
    gamescores();
    startgame();
}
