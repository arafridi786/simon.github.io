var buttonColours = ["red", "green", "blue", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started = false;
var level = 0;
var timeLeft = 0;
var countDownInterval;
var timerSound = new Audio("sounds/timer.mp3");


function nextSequence() {
    userClickedPattern = [];
    $("#level-title").text("Level " + level);
    level++;
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChoosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChoosenColour);
    $("#" + randomChoosenColour).fadeOut(100).fadeIn(100);
    playSound(randomChoosenColour);
    startCountDown();
}

function startCountDown() {
    clearInterval(countDownInterval);
    timeLeft = 5 + gamePattern.length * 2;
    $("#timer").text("Time: " + timeLeft + "s");
    countDownInterval = setInterval(function () {
        timeLeft--;
        $("#timer").text("Time: " + timeLeft + "s");
        if (timeLeft === 3) {
            timerSound.play();
        }
        if (timeLeft<=0) {
            gameOver();
        }
    }, 1000);
}

$(document).on("keypress", function () {
    if (!started) {
        nextSequence();
        started = true;
    }
});

$(".btn").on("click", function () {
    if (!started) return;
    var userChosenColour = this.id;
    userClickedPattern.push(userChosenColour);
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length - 1)
});
function playSound(color) {
    var audio = new Audio("sounds/" + color + ".mp3");
    audio.play();
}
function animatePress(currentColour) {
    $("#" + currentColour).addClass("pressed");

    setTimeout(function () {
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}
function checkAnswer(currentLevel) {
    if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
        if (userClickedPattern.length === gamePattern.length) {
            clearInterval(countDownInterval);
            stopTimerSound();
            setTimeout(function () {
                nextSequence();
            }, 1000);
        }
    } else {
        gameOver();
    }
}

function stopTimerSound(){
    timerSound.pause();
    timerSound.currentTime = 0;
}
function gameOver() {
    clearInterval(countDownInterval);
    stopTimerSound();
    playSound("wrong");
    $("body").addClass("game-over");
    $("#level-title").text("Game over! Press any key to restart");
    setTimeout(function () {
        $("body").removeClass("game-over")
    }, 1000);
    startOver();
}
function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
}