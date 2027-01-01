// console.log("Hello World")


function getComputerChoice(){
    const choices = ["rock","paper","scissors"]
    const computer = Math.floor(Math.random() * 3);
    return choices[computer]
}
// console.log(getComputerChoice())

function getHumanChoice(){
    const getChoice = prompt("Enter Choice: ")
    return getChoice
}
// console.log(getHumanChoice())

const humanScore = 0;
const computerScore = 0;
