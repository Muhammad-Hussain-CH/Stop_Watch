let minute=document.getElementById("minute");
let second=document.getElementById("second");
let millisecond=document.getElementById("millisecond");

let startBtn=document.getElementById("start");
let stopBtn=document.getElementById("stop");
let resetBtn=document.getElementById("reset");

let min=0;
let sec=0;
let milli=0;
let interval;

function start_func() {
    interval=setInterval(() => {
        milli++;
        millisecond.innerHTML=milli;
        if(milli==100){
            sec++;
            second.innerHTML=sec;
            milli=0;
            if(sec<10){
                second.innerHTML="0"+sec;
            }else{
                second.innerHTML=sec;
            }
        }
        if (sec==60) {
            sec=0
            min++;
            if(min<10){
                minute.innerHTML="0"+min;
            }else{
                minute.innerHTML=min;
            }

            }
            
            startBtn.disabled=true;
    }
    ,10);
    
}

function stop_func() {
    clearInterval(interval);
    startBtn.disabled=false;
   
     
}

function reset_func() {
    clearInterval(interval);
    min=0;
    sec=0;
    milli=0;
    minute.innerHTML="00";
    second.innerHTML="00";
    millisecond.innerHTML="00";
    startBtn.disabled=false;
   

}

