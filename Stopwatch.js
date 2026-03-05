const display= document.getElementById("display");
let timer=null;
let startTime=0;
let elapsedTime=0;
let isRunning= false;

function start(){
if (!isRunning){
    startTime= Date.now()-elapsedTime;
    //the timer counts every 10 milliseconds
    timer= setInterval(update, 10);
    isRunning= true;
}
}

function stop(){
if (isRunning){
    clearInterval(timer);
    elapsedTime= Date.now()-startTime;
    isRunning= false;
}
}

function reset(){
clearInterval(timer);
startTime=0;
elapsedTime=0;
isRunning= false;

display.textContent= `00:00:00:00`;
}

function update(){
    const currentTime= Date.now();
    elapsedTime=currentTime-startTime;

    //convert milliseconds to hours
                // divide 1000ms * 60 min * 60 sec
    let hours= Math.floor(elapsedTime / (1000*60*60));

    //convert milliseconds to minutes
                // divide (1000ms * 60 sec) % 60 
                                        // %60 so that when it reaches 60 minutes, resets to 0
    let minutes= Math.floor(elapsedTime / (1000*60)%60);

    //convert milliseconds to seconds
                // divide 1000ms % 60
                                // %60 so that when it reaches 60 seconds, resets to 0
    let seconds= Math.floor(elapsedTime / 1000 % 60);

    //to display the milliseconds as only 2 digits
    let milliseconds= Math.floor(elapsedTime % 1000 /10)

    hours= String(hours).padStart(2,"0")
    minutes= String(minutes).padStart(2,"0")
    seconds= String(seconds).padStart(2,"0")
    milliseconds= String(milliseconds).padStart(2,"0")

    display.textContent= `${hours}:${minutes}:${seconds}:${milliseconds}`;
}