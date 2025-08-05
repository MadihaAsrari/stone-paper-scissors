   let userscore = 0;
   let Computerscore = 0;
   let gameOver = false;

   const choices = document.querySelectorAll(".choice")
   const msg = document.querySelector("#msg");

   const userscorePara = document.querySelector("#user-score");
   const ComputerscorePara = document.querySelector("#Computer-score");

   const winSound = new Audio("sounds/win.mp3");
   const loseSound = new Audio("sounds/lose.mp3");
   const drawSound = new Audio("sounds/draw.mp3");

   

   const genComputerchoice = () => {
       const options =["rock", "paper","scissors"];
       const randIdx = Math.floor(Math.random()*3);
       return options[randIdx];
   };

    const drawgame = () => {
         msg.innerText ="Game was Draw. Play again.";
        msg.style.backgroundColor ="#081b31";
        drawSound.play();

    };

    const showWinner = (userWin) => {
        if(userWin) {
            userscore++;
            userscorePara.innerText = userscore;
            msg.innerText ="you win!"; 
            msg.style.backgroundColor ="green";
            winSound.play();
        }  else {
            Computerscore++;
            ComputerscorePara.innerText = Computerscore;
            msg.innerText = "you Lose." ;
            msg.style.backgroundColor ="red";
            loseSound.play();
        }

        chancesLeft--;
        updateTracker();

        
}



    const playGame = (userchoice) => {
    console.log("user choice =", userchoice);

    // Show thinking message
    msg.innerText = "Computer is thinking... 🤔";
    msg.style.backgroundColor = "#555";

    // Delay computer choice by 1 second
    setTimeout(() => {
        const Computerchoice = genComputerchoice();
        console.log("Computer choice =", Computerchoice);

        if (userchoice === Computerchoice) {
            drawgame();
        } else {
            let userWin = true;
            if (userchoice === "rock") {
                userWin = Computerchoice === "paper" ? false : true;
            } else if (userchoice === "paper") {
                userWin = Computerchoice === "scissors" ? false : true;
            } else {
                userWin = Computerchoice === "rock" ? false : true;
            }
            showWinner(userWin);
        }
    }, 1000); 
    
};




    
 
   
    choices.forEach((choice) => {
       choice.addEventListener("click", () => {
        if (gameOver) return;
        const userchoice = choice.getAttribute("id");
        console.log("choice was clicked", userchoice);

        playGame(userchoice);
    });

    
   });


   document.getElementById("resetBtn").addEventListener("click", () => {
    userscore = 0;
    Computerscore = 0;
    chancesLeft = 5; 
    userscorePara.innerText = userscore;
    ComputerscorePara.innerText = Computerscore;
    msg.innerText = "Scores Reset! Play Again ";
    msg.style.backgroundColor = "#081b31";
    updateTracker();
});




let totalChances = 5;
let chancesLeft = 5;
let userScore = 0;
let computerScore = 0;


function updateTracker() {
  document.getElementById("remainingChances").textContent = chancesLeft;
  document.getElementById("chartUserScore").textContent = userscore;
  document.getElementById("chartCompScore").textContent = Computerscore;
}


function playRound(userChoice) {
  if (chancesLeft === 0) {
    alert("Game Over! Refresh to play again.");
    return;
  }

  

  chancesLeft--; 
  updateTracker(); 
  
  if (chancesLeft === 0) {
    if (userScore > computerScore) {
      alert(" You won the game!");
    } else if (userScore < computerScore) {
      alert(" You lost the game!");
    } else {
      alert(" It's a draw!");
    }
  }
}

