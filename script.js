// console.log("Hello World")


function getComputerChoice(){
    const choices = ["rock","paper","scissors"]
    const computer = Math.floor(Math.random() * 3);
    return choices[computer]
}
console.log(getComputerChoice())

function getHumanChoice(){
    const getChoice = prompt("Enter Choice: ")
    return getChoice.toLowerCase()
}
console.log(getHumanChoice())

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        console.log("DRAW");
    } else if ((humanChoice === "rock") && (computerChoice === "scissors")){
        console.log(`${humanChoice} beats ${computerChoice}`)
        console.log("YOU WIN");
        humanScore++;
    } else if ((humanChoice === "paper") && (computerChoice === "rock")){
        console.log(`${humanChoice} beats ${computerChoice}`)
        console.log("YOU WIN");
        humanScore++;
    } else if ((humanChoice === "scissors") && (computerChoice === "paper")){
        console.log(`${humanChoice} beats ${computerChoice}`)
        console.log("YOU WIN");
        humanScore++;
    } else {
        console.log(`${computerChoice} beats ${humanChoice}`)
        console.log("computer wins");
        computerScore++;
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection)