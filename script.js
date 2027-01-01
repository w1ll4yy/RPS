// console.log("Hello World")


function getComputerChoice(){
    const choices = ["rock","paper","scissors"]
    const computer = Math.floor(Math.random() * 3);
    return choices[computer]
}
// console.log(getComputerChoice())
// console.log("_____________1___________")

function getHumanChoice(){
    const getChoice = prompt("Enter Choice: ")
    return getChoice.toLowerCase()
}
// console.log(getHumanChoice())
// console.log("_____________2___________")

// let humanScore = 0;
// let computerScore = 0;

// function playRound(humanChoice, computerChoice){
//     if (humanChoice === computerChoice){
//         console.log("DRAW");
//     } else if ((humanChoice === "rock") && (computerChoice === "scissors")){
//         console.log(`${humanChoice} beats ${computerChoice}`)
//         console.log("YOU WIN");
//         humanScore++;
//     } else if ((humanChoice === "paper") && (computerChoice === "rock")){
//         console.log(`${humanChoice} beats ${computerChoice}`)
//         console.log("YOU WIN");
//         humanScore++;
//     } else if ((humanChoice === "scissors") && (computerChoice === "paper")){
//         console.log(`${humanChoice} beats ${computerChoice}`)
//         console.log("YOU WIN");
//         humanScore++;
//     } else {
//         console.log(`${computerChoice} beats ${humanChoice}`)
//         console.log("computer wins");
//         computerScore++;
//     }
// }

// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();

// playRound(humanSelection, computerSelection)

function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice){
        if (humanChoice === computerChoice){
            console.log(`${humanChoice} = ${computerChoice}`)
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

    for (let i = 1; i<=5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        console.log(`_____________${i}____________`)
        playRound(humanSelection,computerSelection)
    }
    console.log("__________________")
    console.log(`SCORE BOARD: HUMAN:${humanScore} || COMPUTER:${computerScore}`)
}
playGame()