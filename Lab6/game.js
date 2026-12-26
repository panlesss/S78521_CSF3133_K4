// ===== Game state =====
let gameStarted = false;                 // becomes true after Start Game
let winCount = 0;                        // scoreboard numbers
let lossCount = 0;
let drawCount = 0;
let results = [];                        // every round result: "Win", "Lose" or "Draw"

// Remember the table with only its header row, so Reset can restore it
const historyHeader = document.getElementById("history").innerHTML;

// Make text safe before it is put into innerHTML
function escapeHTML(text) {
	return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ===== startGame(): check the name, show welcome message and start time =====
function startGame() {
	let name = document.getElementById("playerName").value.trim();

	// Stop if the name is empty
	if (name === "") {
		alert("Please enter your name.");
		return;
	}

	document.getElementById("welcome").innerHTML = "Welcome, " + escapeHTML(name) + "!";
	document.getElementById("startTime").innerHTML = "Game started: " + new Date();
	gameStarted = true;
}

// ===== getComputerChoice(): random choice from an array =====
function getComputerChoice() {
	let choices = ["rock", "paper", "scissors"];
	let index = Math.floor(Math.random() * 3);   // 0, 1 or 2
	return choices[index];
}

// ===== playRound(playerChoice): play one round =====
function playRound(playerChoice) {
	// The game must be started first
	if (!gameStarted) {
		alert("Click Start Game first.");
		return;
	}

	let computerChoice = getComputerChoice();
	let outcome;

	// Decide the result: rock beats scissors, scissors beats paper, paper beats rock
	if (playerChoice === computerChoice) {
		outcome = "Draw";
	} else if ((playerChoice === "rock" && computerChoice === "scissors") ||
	           (playerChoice === "scissors" && computerChoice === "paper") ||
	           (playerChoice === "paper" && computerChoice === "rock")) {
		outcome = "Win";
	} else {
		outcome = "Lose";
	}

	// Change both images
	document.getElementById("playerImg").src = playerChoice + ".png";
	document.getElementById("computerImg").src = computerChoice + ".png";

	// Show the result message and change its colour
	let resultBox = document.getElementById("result");
	if (outcome === "Win") {
		resultBox.innerHTML = "You win!";
		resultBox.style.color = "green";
		winCount++;
	} else if (outcome === "Lose") {
		resultBox.innerHTML = "You lose!";
		resultBox.style.color = "red";
		lossCount++;
	} else {
		resultBox.innerHTML = "It's a draw!";
		resultBox.style.color = "grey";
		drawCount++;
	}

	// Update the scoreboard
	document.getElementById("wins").innerHTML = winCount;
	document.getElementById("losses").innerHTML = lossCount;
	document.getElementById("draws").innerHTML = drawCount;

	// Store the result and add a new row to the history table
	results.push(outcome);
	document.getElementById("history").innerHTML +=
		"<tr><td>" + results.length + "</td><td>" + playerChoice +
		"</td><td>" + computerChoice + "</td><td>" + outcome + "</td></tr>";
}

// ===== showSummary(): count wins with a for loop and show the percentage =====
function showSummary() {
	let total = results.length;
	if (total === 0) {
		document.getElementById("summary").innerHTML = "You have not played any rounds yet.";
		return;
	}

	let wins = 0;
	for (let i = 0; i < results.length; i++) {
		if (results[i] === "Win") {
			wins++;
		}
	}

	let percentage = Math.round((wins / total) * 100);
	document.getElementById("summary").innerHTML =
		"You played " + total + " rounds and won " + percentage + "%";
}

// ===== resetGame(): put everything back to the start =====
function resetGame() {
	winCount = 0;
	lossCount = 0;
	drawCount = 0;
	results = [];

	document.getElementById("wins").innerHTML = 0;
	document.getElementById("losses").innerHTML = 0;
	document.getElementById("draws").innerHTML = 0;
	document.getElementById("result").innerHTML = "";
	document.getElementById("summary").innerHTML = "";
	document.getElementById("history").innerHTML = historyHeader;   // header row only
	document.getElementById("playerImg").src = "rock.png";
	document.getElementById("computerImg").src = "rock.png";
}
