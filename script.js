function diceOfPlayer1() {
    var diceThrow1 = Math.floor((Math.random() * 6) + 1);
    document.querySelector(".img1").setAttribute(
        "src", "dice" + diceThrow1 + ".png"
    );
    return diceThrow1;
}

function diceOfPlayer2() {
    var diceThrow2 = Math.floor((Math.random() * 6) + 1);
    document.querySelector(".img2").setAttribute(
        "src", "dice" + diceThrow2 + ".png"
    );
    return diceThrow2;
}

function finalResult(dice1, dice2) {
    if (dice1 > dice2) {
        document.querySelector(".topPart").textContent = "Player 1 wins!";    
    }
    else if (dice1 < dice2) {
        document.querySelector(".topPart").textContent = "Player 2 wins!";
    }
    else {
        document.querySelector(".topPart").textContent = "It is a draw! Better Luck Next Time!";
    }
    document.querySelector(".topPart").style.fontFamily = "Saira Stencil";
    document.querySelector(".topPart").style.fontSize = "30px";
    document.querySelector(".topPart").style.fontWeight = "bold";

}

document.querySelector(".rollDice").addEventListener("click", function() {
   var player1 = diceOfPlayer1();
   var player2 = diceOfPlayer2();
   finalResult(player1, player2);
    
});
