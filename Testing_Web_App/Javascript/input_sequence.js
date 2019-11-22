/******************************************************************************
 * 	Author:
 * 	Date:
 * 	Filename:
 * 	Project:
 * 
 * 	Description:
 * 
 * 
 *****************************************************************************/



var timerLength = 10;
var counter;
var doc;
var content;
var audio = new Audio('../Sounds/Chime.mp3');

function timer_start(){
    document.getElementById("timer").innerHTML="Timer: " + timerLength;
    counter = setInterval(timer_count, 1000);
}

function timer_count() {
    timerLength--;
    if (timerLength <= 0) {
        clearInterval(counter);
        doc = document.getElementById('main');
        let userInput = document.getElementById('sequence').value;
        id = localStorage.getItem('sessionId') + '_sequence_easy';
        save_startTimes_list(id, userInput);        content = 'You have completed, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"input_sequence_hard.html\";''>Next</button>";
        doc.innerHTML = content;
    }
    document.getElementById("timer").innerHTML="Timer: " + timerLength;
}

function run_input_sequence_easy() {
    timer_start();
    doc = document.getElementById('main');
    content = 'Sequence: "sl" ex: sl sl sl sl';
    content += '<br>';
    content += '<textarea id="sequence" rows="15" cols="100" autofocus/>';
    doc.innerHTML = content;
}
