const cells=document.querySelectorAll('.cell');
const gamestatus=document.querySelector('#gamestatus');
const restart=document.querySelector('#resetbtn');
const gameconditions=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
let currentplayer='x';
let running=false;
let options=["","","","","","","","",""];
initializegame();

function initializegame(){
    cells.forEach(cell=>cell.addEventListener('click',clickcell));
    restart.addEventListener('click',restartgame);
    gamestatus.textContent=`${currentplayer}'s turn`;
    running=true;
}

function clickcell(){
    let cellindex=this.getAttribute('classIndex');
    if(options[cellindex]!=='' || !running){
        return;
    }
    cellupdate(this,cellindex);
    checkwinner();
    
}

function cellupdate(cell,index){
    options[index]=currentplayer;
    cell.textContent=currentplayer;
}

function changeplayer(){
    currentplayer=(currentplayer==='x')?'o':'x';
    gamestatus.textContent=`${currentplayer}'s turn`;
}

function checkwinner(){
    let winner=false;
    for(let i=0;i<gameconditions.length;i++){
        const condition=gameconditions[i];
        const cella=options[condition[0]];
        const cellb=options[condition[1]];
        const cellc=options[condition[2]];
        if(cella==='' || cellb==='' || cellc===''){
            continue;
        }
        if(cella===cellb && cellb===cellc){
            winner=true;
            break;
        }
    }
    if(winner){
        gamestatus.textContent=`${currentplayer} wins!`;
        running=false;
    }
    else if(!options.includes('')){
        gamestatus.textContent=`It's a tie!`;
        running=false;
    }
    else{
        changeplayer();
    }
}

function restartgame(){
    currentplayer='x';
    options=["","","","","","","","",""];
    gamestatus.textContent=`${currentplayer}'s turn`;
    cells.forEach(cell=>cell.textContent='');
    running=true;
}