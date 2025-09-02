



function diceLeft() {
    var diceOne = document.querySelector("#img1");
    var randomNumber = Math.floor((Math.random() * 6) + 1);

    /////// concatination: if we use this then we wont need to use if condition. //////////
    var diceurl = "./images/dice" + randomNumber + ".png";

    console.log(randomNumber);
    if (randomNumber === 1) {
        diceOne.src = "./images/dice1.png";
    } else if (randomNumber === 2) {
        diceOne.src = "./images/dice2.png";
    } else if (randomNumber === 3) {
        diceOne.src = "./images/dice3.png";
    } else if (randomNumber === 4) {
        diceOne.src = "./images/dice4.png";
    } else if (randomNumber === 5) {
        diceOne.src = "./images/dice5.png";
    } else if (randomNumber === 6) {
        diceOne.src = "./images/dice6.png";
    } else {
        window.alert("Error!!!");
    }

    return randomNumber;

}


function diceRight() {
    const diceTwo = document.querySelector("#img2");
    var randomNumber = Math.floor((Math.random() * 6) + 1);

    /////// concatination: if we use this then we wont need to use if condition. //////////
    var diceurl = "./images/dice" + randomNumber + ".png";

    if (randomNumber === 1) {
        diceTwo.src = "./images/dice1.png";
    } else if (randomNumber === 2) {
        diceTwo.src = "./images/dice2.png";
    } else if (randomNumber === 3) {
        diceTwo.src = "./images/dice3.png";
    } else if (randomNumber === 4) {
        diceTwo.src = "./images/dice4.png";
    } else if (randomNumber === 5) {
        diceTwo.src = "./images/dice5.png";
    } else if (randomNumber === 6) {
        diceTwo.src = "./images/dice6.png";
    } else {
        window.alert("Error!!!");
    }
    return randomNumber;
}
diceLeft();
diceRight();

let leftDice = diceLeft();
let rightDice = diceRight();

if (leftDice > rightDice) {
    document.querySelector(".container h1").innerHTML = "Player One Wins";
} else if (leftDice < rightDice) {
    document.querySelector(".container h1").innerHTML = "Player Two Wins";
} else {
    document.querySelector(".container h1").innerHTML = "It's a Draw!";
}