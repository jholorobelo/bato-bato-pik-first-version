//for step 4 initializing score
let humanScore = 0;
let computerScore = 0;



//for step 2
function getComputerChoice(){
    let randomNum = Math.random();
    
    if (randomNum >= 0 && randomNum <= 1/3) {
        return "rock"
    } else if (randomNum > 1/3 && randomNum < 2/3) {
        return "paper"
    } else if (randomNum > 2/3 && randomNum <= 1) {
        return "scissor"
    }
}

//for step 3 

function getHumanChoice(){
    let playerChoice = prompt("Rock, paper, or scissor?")
    return playerChoice.toLowerCase()
}

function playRound(humanChoice, computerChoice){
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();
    if (humanChoice == "rock") {
        if (computerChoice == "rock") {
            console.log(`It's a tie. You both picked ${humanChoice}`)
        } else if (computerChoice == "paper"){
            console.log(`You lose. You picked ${humanChoice}, computer picked ${computerChoice}`)
            computerScore++
        } else if (computerChoice == "scissor"){
            console.log(`You win! You picked ${humanChoice}, computer picked ${computerChoice}`)
            humanScore++
        }     
    } else if (humanChoice == "paper"){
        if (computerChoice == "rock") {
            console.log(`You win! You picked ${humanChoice}, computer picked ${computerChoice}`)
            humanScore++
        } else if (computerChoice == "paper"){
            console.log(`It's a tie. You both picked ${humanChoice}`)
        } else if (computerChoice == "scissor"){
            console.log(`You lose. You picked ${humanChoice}, computer picked ${computerChoice}`)
            computerScore++
        }     
    } else if (humanChoice == "scissor"){
         if (computerChoice == "rock") {
            console.log(`You lose. You picked ${humanChoice}, computer picked ${computerChoice}`)
            computerScore++
        } else if (computerChoice == "paper"){
            console.log(`It's a tie. You both picked ${humanChoice}`)
        } else if (computerChoice == "scissor"){
            console.log(`It's a tie. You both picked ${humanChoice}`)
        }  
    }
}

//step 6 play the game five times
function playGame(){
    for (let index = 0; index < 5; index++) {
       playRound()
    }
    console.log(`Player score: ${humanScore}`)
    console.log(`Computer score: ${computerScore}`)
}

playGame()







