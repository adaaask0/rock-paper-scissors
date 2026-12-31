// Generate a random value as either rock, paper, or scissors
function getComputerChoice() {
    return Math.floor(Math.random() * 3 );
}

console.log(getComputerChoice());

// Set up scores for computer and user begin with zero
// Set up maximum number of rounds being five
// Set up round number count
// If game round is less or equal to max round value THEN
//      Initiate a game round
//      Ask user to enter rock, paper, or scissors
//      Evaluate values between user and random value
//      IF user selection is same as computer random THEN
//          - display message "It's a draw. Both selected i.e. paper"
//          - do not add any points 
//          - next round
//      IF user enters paper and random value is rock THEN
//          - display message "You win! Paper beats Rock"
//          - Add score to user
//          - next round
//      IF user enters rock and random value is scissors THEN
//          - display message "You win! Rock beats Scissors"
//          - Add score to user
//          - next round
//      IF user enters scissors and random value is paper THEN
//          - display message "You win! Scissors beats Paper"
//          - Add score to user
//          - next round
//      ELSE user looses THEN
//          - display message "You lost! computer choice beats user choice"
//          - add score to computer
//          - next round
// ELSE display a final score.