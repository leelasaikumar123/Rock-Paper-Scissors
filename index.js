let userScore = 0;
let computerScore = 0;
let choices = document.querySelectorAll("img");
// console.log(choices);
choices.forEach((btn) => {
  btn.addEventListener("click", optionSelect);
});
function optionSelect(event) {
  let userChoice = event.target.getAttribute("id");
  let value = ComputerChoice();
  let ComChoice = choices[value - 1].getAttribute("id");
  let message = document.querySelector("#result");
  console.log(userChoice + " " + ComChoice);
  if (userChoice === ComChoice) {
    document.querySelector(".score>.myscore>h1").innerText = userScore;
    document.querySelector(".score>.computerscore>h1").innerText =
      computerScore;
    message.innerText = "It's A Draw";
    message.style.backgroundColor = "black";
  } else if (userChoice === "rock" && ComChoice === "paper") {
    computerScore++;
    document.querySelector(".score>.myscore>h1").innerText = userScore;
    document.querySelector(".score>.computerscore>h1").innerText =
      computerScore;
    message.innerText = "computer choose paper";
    message.style.backgroundColor = "red";
  } else if (userChoice === "rock" && ComChoice === "scissors") {
    userScore++;
    document.querySelector(".score>.myscore>h1").innerText = userScore;
    document.querySelector(".score>.computerscore>h1").innerText =
      computerScore;
    message.innerText = "computer choose scissors";
    message.style.backgroundColor = "green";
  } else if (userChoice === "paper" && ComChoice === "rock") {
    userScore++;
    document.querySelector(".score>.myscore>h1").innerText = userScore;
    document.querySelector(".score>.computerscore>h1").innerText =
      computerScore;
    message.innerText = "computer choose rock";
    message.style.backgroundColor = "green";
  } else if (userChoice === "paper" && ComChoice === "scissors") {
    computerScore++;
    document.querySelector(".score>.myscore>h1").innerText = userScore;
    document.querySelector(".score>.computerscore>h1").innerText =
      computerScore;
    message.innerText = "computer choose scissors";
    message.style.backgroundColor = "red";
  } else if (userChoice === "scissors" && ComChoice === "rock") {
    computerScore++;
    document.querySelector(".score>.myscore>h1").innerText = userScore;
    document.querySelector(".score>.computerscore>h1").innerText =
      computerScore;
    message.innerText = "computer choose rock";
    message.style.backgroundColor = "red";
  } else if (userChoice === "scissors" && ComChoice === "paper") {
    userScore++;
    document.querySelector(".score>.myscore>h1").innerText = userScore;
    document.querySelector(".score>.computerscore>h1").innerText =
      computerScore;
    message.innerText = "computer choose paper";
    message.style.backgroundColor = "green";
  }
}

function ComputerChoice() {
  return Math.ceil(Math.random() * 3);
}
