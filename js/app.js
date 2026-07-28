// 1) Define any variables used to track the state of the game:
//    The players choice
//    The computers choice
//    The match result - win/lose/tie
//    A result message - display who won that round
// 2) Define the required constants:
//    There are only 3 choices a user can make ("rock", "paper", "scissors")
//    We'll need a reference to a DOM element to display messages
// 3) Handle a player clicking a button
// 4) Handle generating random selections for the computer player
// 5) Compare the player choice to the computer choice, and check for a winner
// 6) Render a win/lose/tie message to the player 
//    Include both player and computer selections in the message
//    Clearly indicate who won

//--------------done---------------------- Constants 
//--------------done---------------------- Variables 
//--------------done------ Cached Element References 
//--------------done---------------------- Functions 
//--------------done---------------- Event Listeners 



const resultDisplay =document.getElementById('result-display')
const rockBtn=document.getElementById('rock')
const paperBtn=document.getElementById('paper')
const scissorsBtn=document.getElementById('scissors')

let playerChoice=""
let computerChoice=""
let resultMessage=""

const choices=["rock","paper","scissors"]

function getComputerChoice(){
const randomIndex= Math.floor(Math.random()* choices.length)
return choices[randomIndex]

}


function playRound(choice){
  playerChoice=choice
  computerChoice= getComputerChoice()


//the tie cases
  if(playerChoice===computerChoice){
    resultMessage = "It's a tie!"
  }
  
  //the winning cases
  else if((playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')){

    resultMessage = "You win!";
  }
  
  
  //the computer winning
  else{
    resultMessage = "Computer wins!";
  }
resultDisplay.textContent = 'Computer: ' + computerChoice.toUpperCase() + ' — ' + resultMessage;

}



rockBtn.addEventListener('click', function(){
playRound('rock');
})

paperBtn.addEventListener('click', function(){
playRound('paper');
})

scissorsBtn.addEventListener('click', function(){
playRound('scissors');
})
