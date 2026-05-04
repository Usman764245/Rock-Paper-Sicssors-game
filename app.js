let userScore = 0;
let comScore = 0;
const choices = document.querySelectorAll(".choice");
const msgs = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const comScorepara = document.querySelector("#com-score");
const genComputer = () => {
  const options = ["rock", "paper", "scissors"];
  const genIndx = Math.floor(Math.random() * 3);
  return options[genIndx];
};

const drawGame = () => {
  msgs.innerText = "it's a draw ! try again";
  msgs.style.backgroundColor = "#081b31";
};

const winner = (userWin, userChoice, comChoice) => {
  if (userWin) {
    userScore++;
    userScorepara.innerText = userScore;
    msgs.innerText = `you Win! ${userChoice} beats ${comChoice}.`;
    msgs.style.backgroundColor = "green";
  } else {
    comScore++;
    comScorepara.innerText = comScore;
    msgs.innerText = `you lose ${comChoice} beats ${userChoice}.`;
    msgs.style.backgroundColor = "red";
  }
};
const playGame = (userChoice) => {
  const comChoice = genComputer();
  if (userChoice === comChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice == "rock") {
      userWin = comChoice !== "paper";
    } else if (userChoice == "paper") {
      userWin = comChoice !== "scissors";
    } else {
      userWin = comChoice !== "rock";
    }
    winner(userWin, userChoice, comChoice);
  }
};
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
