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