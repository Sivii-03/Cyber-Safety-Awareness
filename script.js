
function checkAnswer(answer) {

    if (answer === "correct") {
        document.getElementById("result").innerHTML =
            "Correct! Great job! Stay Safe!";
    } 
    else {
        document.getElementById("result").innerHTML =
            "Wrong answer! Be careful with suspicious links.";
    }

}
