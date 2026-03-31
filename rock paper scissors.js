const rock = document.getElementById("rock");
const paper = document.getElementById('paper');
const scissors = document.getElementById('scissors');
const result = document.getElementById('result');
let userchoice;
let computerchoice;
let userscore = 0;
let computerscore = 0;
let currentround = 0;
let totalrounds = 0;
let gameover = false;

rock.disabled = paper.disabled = scissors.disabled = true;

rock.addEventListener('click', () => { playgame('rock'); });
paper.addEventListener('click', () => { playgame('paper'); });
scissors.addEventListener('click', () => { playgame('scissors'); });

document.getElementById('startgame').addEventListener('click', () => {
    totalrounds = parseInt(document.getElementById('rounds').value);
    document.getElementById('startgame').style.display = 'none';
    if (totalrounds != 3 && totalrounds != 5) {
        alert('please select a valid game mode to start the game');
        document.getElementById('startgame').style.display = 'block';
        return;
    }
    rock.disabled = false;
    paper.disabled = false;
    scissors.disabled = false;
});

function playgame(choice) {
    if (gameover) return;
    userchoice = choice;
    const random = (Math.floor(Math.random() * 3));
    computerchoice = random === 0 ? 'rock' : random === 1 ? 'paper' : 'scissors';
    document.getElementById('computerchoice').textContent = `computer choice: ${computerchoice}`;

    if (computerchoice === userchoice) {
        result.textContent = 'its a tie!';
        result.style.color = 'gray';
    }
    else if (computerchoice == 'rock' && userchoice == 'paper' || computerchoice == 'paper' && userchoice == 'scissors' || computerchoice == 'scissors' && userchoice == 'rock') {
        userscore += 1;
        currentround += 1;
        result.textContent = 'you win this round!';
        result.style.color = 'green';
    }
    else {
        computerscore += 1;
        currentround += 1;
        result.textContent = 'computer wins this round!';
        result.style.color = 'red';

    }
    document.getElementById('userscore').textContent = `your score:${userscore}`;
    document.getElementById('computerscore').textContent = `computer score:${computerscore}`;
    if (currentround === totalrounds) {
        endgame();
    }
}
function endgame() {
    gameover = true;
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
    if (userscore > computerscore) {
        result.textContent = 'Congratulations! You won the game!';
        result.style.color = 'green';
    }
    else if (computerscore > userscore) {
        result.textContent = 'Computer won the game! Better luck next time!';
        result.style.color = 'red';
    }
    else {
        result.textContent = "It's a tie game!";
        result.style.color = 'gray';
    }
    result.style.fontWeight = 'bold';
    result.style.fontSize = '24px';
}

document.getElementById('resetgame').addEventListener('click', () => {
    userscore = 0;
    computerscore = 0;
    currentround = 0;
    totalrounds = 0;
    gameover = false;
    document.getElementById('userscore').textContent = `your score:${userscore}`;
    document.getElementById('computerscore').textContent = `computer score:${computerscore}`;
    result.textContent = '';
    result.style.fontWeight = 'normal';
    result.style.fontSize = '';
    document.getElementById('rounds').value = '';
    document.getElementById('startgame').style.display = 'block';
    document.getElementById('computerchoice').textContent = `computer choice: `;
    rock.disabled = paper.disabled = scissors.disabled = true;
})

/*          OR
const games=['rock','paper','scissors'];
const playerwindow=document.getElementById('player-choice');
const computerwindow=document.getElementById('computer-choice');
const resultwindow=document.getElementById('result');
let playerscore=document.getElementById('player-score');
let computerscore=document.getElementById('computer-score');
let player=0;
let computer=0;

function playgame(userchoice){
    const computerchoice=games[Math.floor(Math.random()*3)];
    let result='';
    if(userchoice===computerchoice){
        result='Its a tie!';
    }  
    else{
        switch(playerchoice){
            case 'rock':
                result=(computerchoice==='scissors')?'You win!':'Computer wins!';
                break;
            case 'paper':
                result=(computerchoice==='rock')?'You win!':'Computer wins!';
                break;  
            case 'scissors':   
                result=(computerchoice==='paper')?'You win!':'Computer wins!';
                break;  
        }
    }
    playerwindow.textContent=`Player choice: ${userchoice}`;
    computerwindow.textContent=`Computer choice: ${computerchoice}`;
    resultwindow.textContent=result;
    resultwindow.classList.remove('win','lose','tie');
    switch(result){
        case 'You win!':
            player++;
            playerscore.textContent=`Player Score: ${player}`;
            resultwindow.classList.add('win');
            break;
        case 'Computer wins!':
            computer++;
            computerscore.textContent=`Computer Score: ${computer}`;
            resultwindow.classList.add('lose');
            break;
        case 'Its a tie!':
            resultwindow.classList.add('tie');
            break;
}
}
 */
