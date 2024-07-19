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

    if(event.key=="Enter" && jumpWorker == 0 && runWorker == 0) {
        clearInterval(runWorker);
        runWorker = 0;
        clearInterval(idleWorker);
        idleWorker = 0;
        fight();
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
        runCount += 1;
        if (runCount == 11) {
            runCount = 1;
        }
        document.getElementById("character").src = "cha/Run (" + runCount + ").png";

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
            marginTop -= 25;
            document.getElementById("character").style.marginTop = marginTop + "px";
        }

        if(jumpCount>5 && jumpCount<=10) {
            marginTop += 25;
            document.getElementById("character").style.marginTop = marginTop + "px";
        }

        document.getElementById("character").src = "cha/jump" + jumpCount + ".png";
    },80)
}




//-----------------------------------------------------------------------------------------
//Fight
var fightCount = 1;
var fightWorker = 0;

function fight() {
    if(fightWorker) return;
    fightWorker = setInterval(()=> {
        document.getElementById("character").src = "cha/Attack (" + fightCount + ").png";
        fightCount += 1;
        if(fightCount == 11) {
            fightCount = 1;
            clearInterval(fightWorker);
            fightWorker = 0;
            idle();
        }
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

        zombie.forEach(x => {
            var currentLeft = parseInt(x.style.marginLeft) || 0;
            x.style.marginLeft = (currentLeft - 10) + "px";
        });        
    },50)
}




//--------------------------------------------------------------------------------
// Play Idle
var idleCount = 1;
var idleWorker = 0;

if (runWorker == 0 && idleWorker == 0) {
    idle();
}





//Zombiezzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz..............................

var maleMargin = [500, 1500, 2800];
var zombie = [];

function maleZombie(x) {

    maleMargin.forEach(x =>{
        var male = document.createElement("img");
        male.className = "male";
        male.src = "male/Idle (1).png";
        document.getElementById("background").appendChild(male);
        male.style.marginLeft = x + "px";
        zombie.push(male);
    }) 
}


var femaleMargin = [2200];
function femaleZombie(x) {

    femaleMargin.forEach(x =>{
        var female = document.createElement("img");
        female.className = "female";
        female.src = "female/Idle (1).png";
        document.getElementById("background").appendChild(female);
        female.style.marginLeft = x + "px";
        zombie.push(female);
    })
}


var zIdleCount = 1;
var zIdleWorker = 0;
var isReverse = false;

function zombieIdle() {

    if(zIdleWorker) return;

    zIdleWorker = setInterval(()=> {

        zombie.forEach(x=> {
            if (x.className === 'male') {
                x.src = "male/Idle (" + zIdleCount + ").png";
            }
            if (x.className === 'female') {
                x.src = "female/Idle (" + zIdleCount + ").png";
            }
        })

        if (!isReverse) {
            zIdleCount += 1;
            if (zIdleCount > 10) {
                zIdleCount = 10;
                isReverse = true;
            }
        } else {
            zIdleCount -= 1;
            if (zIdleCount < 1) {
                zIdleCount = 1;
                isReverse = false;
            }
        }
    },100)
}




maleZombie();
femaleZombie();
zombieIdle();





