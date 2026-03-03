let progressBar = document.getElementById("progress");
let rrInput = document.getElementById("rrInput");
let updateButton = document.getElementById("updateButton");

updateButton.addEventListener("click", function () {
    
    let rrValue = rrInput.value;

    progressBar.style.width = rrValue + "%";

});

updateButton.addEventListener("click", function () {
    
    let rrValue = Number(rrInput.value);

    if (rrValue < 0) {
        rrValue = 0;
    }

    if (rrValue > 100) {
        rrValue = 100;
    }

    progressBar.style.width = rrValue + "%";
    rankRR.textContent = rrValue + " / 100 RR";

});

let winsInput = document.getElementById("winsInput");
let lossesInput = document.getElementById("lossesInput");
let calcWinrateButton = document.getElementById("calcWinrate");
let winrateValue = document.getElementById("winrateValue");

calcWinrateButton.addEventListener("click", function () {

    let wins = Number(winsInput.value);
    let losses = Number(lossesInput.value);

    let totalGames = wins + losses;

    if (totalGames === 0) {
        winrateValue.textContent = "0%";
        return;
    }

    let winrate = (wins / totalGames) * 100;

    winrateValue.textContent = winrate.toFixed(1) + "%";

});

let matches = [];

let addWinButton = document.getElementById("addWin");
let addLossButton = document.getElementById("addLoss");

addWinButton.addEventListener("click", function () {
    matches.push("win");
    updateStats();
});

addLossButton.addEventListener("click", function () {
    matches.push("loss");
    updateStats();
});

function updateStats() {

    let wins = 0;
    let losses = 0;

    for (let i = 0; i < matches.length; i++) {

        if (matches[i] === "win") {
            wins++;
        } else {
            losses++;
        }

    }

    let totalGames = wins + losses;

    if (totalGames === 0) {
        winrateValue.textContent = "0%";
        return;
    }

    let winrate = (wins / totalGames) * 100;

    winrateValue.textContent = winrate.toFixed(1) + "%";

}