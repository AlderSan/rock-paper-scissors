console.log("Hello World!");

let button = undefined;
let roundContainer = document.querySelector("div.round");
let scoreContainer = document.querySelector("div.score");
// rock paper scissors game
// getComputerChoice() - randomly returns "rock", "paper", or "scissors"
// math.random() to select
// test with console.log

function getComputerChoice(){
    let choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return "Rock";
    } else if (choice === 1) {
        return "Paper";
    } else {
        return "Scissors";
    }
}


// playRound
// parameters - humanChoice, computerChoice
// make humanChoice case-insensitive 
// console.log a string value representing win or loss and results
// increment humanScore or computerScore 

function playRound(humanChoice, computerChoice){
    let win = checkWin(humanChoice, computerChoice);
    let roundText = document.createElement("p");

    switch (win){
        case "draw":
            roundText.innerText = `Draw!`;
            console.log(`Draw!`);
            break;
        case true:
            roundText.innerText = `You win! ${humanChoice} beats ${computerChoice}.`;
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
            break;
        case false:
            roundText.innerText = `You lose! ${computerChoice} beats ${humanChoice}.`;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
            break;
    }
    return win;
}

function checkWin(humanChoice, computerChoice){
    let win = undefined;
        switch (computerChoice) {
        case "Rock":
            switch (humanChoice) {
                case "Rock":
                    win = "draw";
                    break;
                case "Paper":
                    win = true;
                    break;
                case "Scissors":
                    win = false;
                    break;
            }
            break;
        case "Paper":
            switch (humanChoice) {
                case "Rock":
                    win = false;
                    break;
                case "Paper":
                    win = "draw";
                    break;
                case "Scissors":
                    win = true;
                    break;
            }
            break;        
        case "Scissors":
            switch (humanChoice) {
                case "Rock":
                    win = true;
                    break;
                case "Paper":
                    win = false;
                    break;
                case "Scissors":
                    win = "draw";
                    break;
            }
            break;
    }
    return win;
}

function playGame() {
    let humanSelection = undefined;
    let computerSelection = undefined;
    let round = undefined;
    let humanScore = 0;
    let computerScore = 0;
    for (let i = 0; i < 5; i++){
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        round = playRound(humanSelection, computerSelection);
        switch (round){
            case "draw":
                break;
            case true:
                humanScore++;
                break;
            case false:
                computerScore++;
                break;
        }
        console.log(`Human Score: ${humanScore}`);
        console.log(`Computer Score: ${computerScore}`);
    }
    if (computerScore === humanScore){
        console.log("It's a draw!");
    } else if (computerScore > humanScore) {
        console.log("You lose!");
    } else {
        console.log("You win!");
    }
}