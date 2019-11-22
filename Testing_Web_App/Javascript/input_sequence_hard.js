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



var timeLength = 10;
var counter;
var doc;
var content;
var audio = new Audio('../Sounds/Chime.mp3');

function timer_start(){
    document.getElementById("timer").innerHTML="Timer: " + timeLength;
    counter = setInterval(timer_count, 1000);
}

function timer_count() {
    timeLength--;
    if (timeLength <= 0) {
        clearInterval(counter);
        doc = document.getElementById('main');
        let userInput = document.getElementById('sequence').value;
        id = localStorage.getItem('sessionId') + '_sequence_hard';
        save_startTimes_list(id, userInput);
        content = 'You have completed, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"finished.html\";''>Next</button>";
        doc.innerHTML = content;
    }
    document.getElementById("timer").innerHTML="Timer: " + timeLength;
}

function run_input_sequence_hard() {
    timer_start();
    doc = document.getElementById('main');
    content = 'Sequence: "ekvap" ex: "ekvap ekvap ekvap "';
    content += '<br>';
    content += '<textarea id="sequence" rows="15" cols="100" autofocus/>';
    doc.innerHTML = content;
}