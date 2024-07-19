// Control
var wHeld = false;

document.addEventListener("keydown", function(event) {

    if(event.key=="w") {
        wHeld = true;
        clearInterval(idleWorker);
        idleWorker = 0;
        moveBackground();
        if(jumpWorker==0) {
            run();
        }
    }

    if(event.key==" ") {
        clearInterval(runWorker);
        runWorker = 0;
        clearInterval(idleWorker);
        idleWorker = 0;
        if(jumpWorker==0){
            jump();
        }
    }
});

document.addEventListener("keyup", function(event) {

    if(event.key=="w"){
        wHeld = false;
        clearInterval(runWorker);
        runWorker = 0;
        clearInterval(backgroundWorker);
        backgroundWorker = 0;
        if(jumpWorker==0){
            idle();
        }
    }
});






//-----------------------------------------------------------------------
// Idle
function idle() {

    if(idleWorker) return;
    if(jumpWorker==0 && runWorker==0) {
        idleWorker = setInterval(() => {
            document.getElementById("character").src = "cha/Idle (" + idleCount + ").png";
            idleCount += 1;
            if (idleCount == 11) {
                idleCount = 1;
            }
        }, 100);
    }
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



//------------------------------------------------------------------------------
//Jump
var jumpWorker = 0;
var jumpCount = 1;
var marginTop = 410;


function jump() {

    jumpWorker = setInterval(()=> {
        jumpCount += 1;

        if(jumpCount == 11) {
            jumpCount = 1;
            clearInterval(jumpWorker);
            jumpWorker = 0;

            if(runWorker==0 && idleWorker==0) {
                idle();
            }

            if(wHeld) {
                run();
            }
        }

        if(jumpCount<=5) {
            marginTop -= 20;
            document.getElementById("character").style.marginTop = marginTop + "px";
        }

        if(jumpCount>5 && jumpCount<=10) {
            marginTop += 20;
            document.getElementById("character").style.marginTop = marginTop + "px";
        }

        document.getElementById("character").src = "cha/jump" + jumpCount + ".png";
    },80)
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


