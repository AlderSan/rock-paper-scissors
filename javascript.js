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