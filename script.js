// Function 1: Assemble message to be displayed with sound
function showMessage() {
  const msg = document.getElementById("message");
  const sound = document.getElementById("assembleSound");

  msg.innerText = "AVENGERS... ASSEMBLE!";
  msg.style.opacity = 1;

  sound.currentTime = 0; // restart if clicked again
  sound.play();

  sound.onended = function() {
    msg.style.opacity = 0;
  };
}


// Function 2: which avenger are you quiz
function findAvenger() {
    let answers = [
        document.getElementById("q1").value,
        document.getElementById("q2").value,
        document.getElementById("q3").value
    ];

    let score = {
        hulk: 0,
        ironman: 0,
        strange: 0,
        cap: 0
    };
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] !== "") {
            score[answers[i]]++;
        }
    }
    let max = 0;
    let result = "";

    for (let hero in score) {
        if (score[hero] > max) {
            max = score[hero];
            result = hero;
        }
    }

    let output = "";

    if (result === "hulk") {
        output = `
        <img src="images/hulk.jpg" class="result-img">
        <p>You are Hulk 💪 – Strong and unstoppable!</p>`;
    } 
    else if (result === "ironman") {
        output = `
        <img src="images/ironman.jpg" class="result-img">
        <p>You are Iron Man 🤖  Genius and innovative!</p>`;
    } 
    else if (result === "strange") {
        output = `
        <img src="images/drstrange.jpg" class="result-img">
        <p>You are Doctor Strange 🔮 Wise and powerful!</p>`;
    } 
    else if (result === "cap") {
        output = `
        <img src="images/captain.jpg" class="result-img">
        <p>You are Captain America 🛡️  Brave leader!</p>`;
    } 
    else {
        output = "<p>Please answer all questions!</p>";
    }

    document.getElementById("result").innerHTML = output;
}