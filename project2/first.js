const boxes =document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".winNote");
let msg = document.querySelector("#msg");
let turn0=true;

let wonPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];


const resetGame = () => {
  turn0 = true;
  enableBoxes();
  msgContainer.classList.add("hide");
}





boxes.forEach((box)=>{
  box.addEventListener("click",() =>{
    if(turn0){
      box.innerText = "O";
      turn0=false;
    }
    else{
      box.innerText ="X";
      turn0 = true;
    }
    box.disabled = true;

    checkWinner();
  });
  
});

const disableBoxes = () => {
  for(let box of boxes){
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for(let box of boxes){
    box.disabled = false;
    box.innerText = "";
  }
};

let scores = { O: 0, X: 0, draws: 0 };

const updateScore = () => {
  document.querySelector("#score").innerText =
    `O: ${scores.O} | X: ${scores.X} | Draws: ${scores.draws}`;
};

const showDraw = () => {
  scores.draws++;
  updateScore();
  msg.innerText = "It's a Draw!";
  msgContainer.classList.remove("hide");
  disableBoxes();
};





const showWinner = (winner) =>{
  msg.innerText =  `Congratulations, Winner is "${winner}"`;
  msgContainer.classList.remove("hide");
  disableBoxes();
    scores[winner]++;
  updateScore();
};

const checkWinner = ()=> {  
    for (let pattern of wonPatterns){
      let pos1Val = boxes[pattern[0]].innerText;
      let pos2Val = boxes[pattern[1]].innerText;
      let pos3Val = boxes[pattern[2]].innerText;
      
      if (pos1Val!="" && pos2Val!="" && pos3Val!=""){
        
        if (pos1Val===pos2Val && pos2Val===pos3Val){
            console.log("winner",pos1Val);
           
            showWinner(pos1Val);
          return;
        }
      }
    }
      if ([...boxes].every(box => box.innerText !== "")) {
      showDraw();
      }
};


newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);

let vsComputer = false;
const modeBtn = document.querySelector("#mode-btn");
const game = document.querySelector(".game");

modeBtn.addEventListener("click", () => {
  vsComputer = !vsComputer;
  modeBtn.innerText = vsComputer ? "Play with Friend" : "Play vs Computer";
  resetGame();
});

const computerMove = () => {
  game.style.pointerEvents = "auto";
  const gameOver = !msgContainer.classList.contains("hide");
  if (turn0 || gameOver) return;
  const empty = [...boxes].filter(box => box.innerText === "");
    const findSpot = mark => {
    for (let p of wonPatterns) {
      const values = p.map(i => boxes[i].innerText);
      if (values.filter(v => v === mark).length === 2 && values.includes("")) {
        return boxes[p[values.indexOf("")]];
      }
    }
  };

  const random = empty[Math.floor(Math.random() * empty.length)];
  (findSpot("X") || findSpot("O") || random).click();
};

boxes.forEach(box => {
  box.addEventListener("click", () => {
    if (vsComputer && !turn0) {
      game.style.pointerEvents = "none";
      setTimeout(computerMove, 400);
    }
  });
});