// Control
document.addEventListener("keydown", function(event) {
    if(event.key=="w") {
        clearInterval(idleWorker);
        idleWorker = 0;
        run();
        moveBackground();
    }
});

document.addEventListener("keyup", function(event) {
    if(event.key=="w"){
        clearInterval(runWorker);
        runWorker = 0;
        clearInterval(backgroundWorker);
        backgroundWorker = 0;
        idle();
    }
});





//-----------------------------------------------------------------------
// Idle
function idle() {
    idleWorker = setInterval(() => {
        document.getElementById("character").src = "cha/Idle (" + idleCount + ").png";
        idleCount += 1;
        if (idleCount == 11) {
            idleCount = 1;
        }
    }, 100);
}





//-----------------------------------------------------------------------------------
// Run

var runCount = 1;
var runWorker = 0;

function run() {
    clearInterval(idleWorker);
    idleWorker = 0;
    
    if (runWorker) return;
    
    runWorker = setInterval(() => {
        document.getElementById("character").src = "cha/Run (" + runCount + ").png";
        runCount += 1;

        if (runCount == 11) {
            runCount = 1;
        }
    },80);
}



//--------------------------------------------------------------------------------
//Move Background
var backgroundWorker = 0;
var backgroundX = 0;

function moveBackground() {

    if(backgroundWorker) return;

    backgroundWorker = setInterval(()=> {
        backgroundX -= 10;
        document.getElementById("background").style.backgroundPositionX = backgroundX + "px";
    },50)
}




//--------------------------------------------------------------------------------
// Play Idle

var idleCount = 1;
var idleWorker = 0;

if (runWorker == 0) {
    idle();
}


