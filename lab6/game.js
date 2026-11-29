// Game state variables
let gameStarted = false;
let playerName = "";
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Starts the game after validating the player's name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  playerName = nameInput;
  gameStarted = true;

  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + playerName + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Returns a random choice from ["rock", "paper", "scissors"]
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Plays a single round and updates UI, score, history table, and results array
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update images and labels for both choices
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";
  document.getElementById("playerChoiceLabel").innerHTML = playerChoice;
  document.getElementById("computerChoiceLabel").innerHTML = computerChoice;

  let outcome = "";
  let message = "";
  const resultEl = document.getElementById("result");

  // Determine winner using if...else
  if (playerChoice === computerChoice) {
    outcome = "Draw";
    draws++;
    document.getElementById("draws").innerHTML = draws;
    message = "It's a Draw! Both chose " + playerChoice + ".";
    resultEl.style.color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    wins++;
    document.getElementById("wins").innerHTML = wins;
    message = playerName + " Wins! " + playerChoice + " beats " + computerChoice + ".";
    resultEl.style.color = "green";
  } else {
    outcome = "Lose";
    losses++;
    document.getElementById("losses").innerHTML = losses;
    message = playerName + " Loses! " + computerChoice + " beats " + playerChoice + ".";
    resultEl.style.color = "red";
  }

  resultEl.innerHTML = message;
  results.push(outcome);

  // Append a new row to the history table
  const historyBody = document.getElementById("historyBody");
  historyBody.innerHTML +=
    "<tr>" +
    "<td>" + roundCount + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td>" + outcome + "</td>" +
    "</tr>";
}

// Counts wins with a for loop and displays total rounds and rounded win percentage
function showSummary() {
  const totalRounds = results.length;

  if (totalRounds === 0) {
    document.getElementById("summaryText").innerHTML = "You played 0 rounds and won 0%.";
    return;
  }

  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const winPercentage = Math.round((winCount / totalRounds) * 100);
  document.getElementById("summaryText").innerHTML =
    "You played " + totalRounds + " rounds and won " + winPercentage + "%.";
}

// Resets scores, results array, history table, and messages
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "grey";
  document.getElementById("summaryText").innerHTML = "";
}