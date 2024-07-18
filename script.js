//Controller
//function controller(event) {
//    if(event.key=="w") {
//        if(runWorker==0) {
//            run();          
//        }
//    }
//}

document.addEventListener("keydown", function(event) {
    clearInterval(idleWorker);
    idleWorker = 0;
    run();

})

document.addEventListener("keyup", function(event) {
    clearInterval(runWorker);
    runWorker = 0;
    idle();
})


function idle() {
    idleWorker = setInterval(()=> {
        document.getElementById("character").src = "cha/Idle (" + idleCount + ").png";
        idleCount += 1;
        if(idleCount==11){
            idleCount = 1;
        }
    },100)
}
//-----------------------------------------------------------------------------------


//-----------------------------------------------------------------------------------
//Run

var runCount = 1;
var runWorker = 0;
function run() {
 
    document.getElementById("character").src = "cha/Run (" + runCount + ").png";
    
    runCount += 1;

    if(runCount==11) {
        runCount = 1;
    }
    
}

//--------------------------------------------------------------------------------
//Idle
var idleCount = 1;
var idleWorker = 0;

if(runWorker==0) {
    idle();
}