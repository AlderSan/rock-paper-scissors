console.log("Hello World!");

let humanScore = 0;
let computerScore = 0;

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

// getHumanChoice
// prompt player for choice
// assume player will provide valid prompt at this time
// test with console.log

function getHumanChoice(){
    let choice = prompt("What is your choice?");
    return choice;
}


// playRound
// parameters - humanChoice, computerChoice
// make humanChoice case-insensitive 
// console.log a string value representing win or loss and results
// increment humanScore or computerScore 

function playRound(humanChoice, computerChoice){
    let win = checkWin(humanChoice, computerChoice);
    switch (win){
        case "Draw":
            console.log(`Draw!`);
            break;
        case true:
            console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
            humanScore++;
            break;
        case false:
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
            computerScore++;
            break;
    }
}

function checkWin(humanChoice, computerChoice){
    let choice = humanChoice.toLowerCase();
    let win = undefined;
        switch (computerChoice) {
        case "Rock":
            switch (choice) {
                case "rock":
                    win = "draw";
                    break;
                case "paper":
                    win = true;
                    break;
                case "scissors":
                    win = false;
                    break;
            }
            break;
        case "Paper":
            switch (choice) {
                case "rock":
                    win = false;
                    break;
                case "paper":
                    win = "draw";
                    break;
                case "scissors":
                    win = true;
                    break;
            }
            break;        
        case "Scissors":
            switch (choice) {
                case "rock":
                    win = true;
                    break;
                case "paper":
                    win = false;
                    break;
                case "scissors":
                    win = "draw";
                    break;
            }
            break;
    }
    return win;
}