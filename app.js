let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#newGame");
let msgConatiner = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");
let turn0 = true;

const resetGame = () => {
  turn0 = true;
  enableBoxes();
  msgConatiner.classList.add("hide");
};

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0 === true) {
      //player 0's turn
      box.innerText = "0";
        box.classList.remove("boxX");
      box.classList.add("box0");
    
      turn0 = false;
    } else {
      //player X's turn
      box.innerText = "X";
      box.classList.remove("box0");
      box.classList.add("boxX");
      
      
      turn0 = true;
    }
    box.disabled = true;

    checkWinner();
  });
});
const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `congratulations! winner is ${winner} `;
  msgConatiner.classList.remove("hide");
  disableBoxes();
};
const draw = () => {
  msg.innerText = "Draw start a new game!";
  msgConatiner.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  let winnerFound = false;
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);


        winnerFound = true;
        return;
      }
    }

    let allFilled = true;
    boxes.forEach((box) => {
      if (box.innerText === "") {
        allFilled = false;
      }
    });

    if (!winnerFound && allFilled) {
      draw();
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
