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



// var count = 90;
// var counter;
var doc;
var content;
var iter = 0;
var startTimes = [];
var answersEasy = [];
var answersHard = [];
var audio = new Audio('../Sounds/Chime.mp3');

// function timer_start() {
//     document.getElementById("timer").innerHTML = "Timer: " + count;
//     counter = setInterval(timer_count, 1000);
// }

// function timer_count() {
//     count--;
//     if (count <= 0) {
//         clearInterval(counter);
//         doc = document.getElementById('main');
//         content = 'You have run out of time, click on the <b>Next</b> button to continue';
//         content += '<br>';
//         content += "<button id='continue' onclick='location.href = \"index.html\";''>Next</button>";
//         doc.innerHTML = content;
//     }
//     document.getElementById("timer").innerHTML = "Timer: " + count;
// }

function run_higher_lower_easy() {
    let given = [5, 9, 4, 13, 54, 6, 27, 11, 31, 7];
    let compare = [20, 1, 16, 3, 17, 19, 8, 29, 14, 100];
    storeTime();

    doc = document.getElementById('main');
    if (iter < given.length - 1) {
        content = 'Please pick whether the 2nd number is higher or lower';
        content += '<br>';
        content += given[iter] + ' || ' + compare[iter];
        content += '<br>';
        // content += "<form onsubmit='run_higher_lower_hard(); storeAnswer(this);'>";
        content += "<button id='higher' value='h' onclick='run_higher_lower_easy(); storeAnswerEasy(this);'>Higher</button>";
        content += "<button id='lower' value='l' onclick='run_higher_lower_easy(); storeAnswerEasy(this);'>Lower</button>";
        // content += '</form>';
    }
    else {
        id = localStorage.getItem('sessionId') + '_higher_lower_easy';
        save_startTimes_list(id, answersEasy);
        content = 'Please pick whether the 2nd number is higher or lower';
        content += '<br>';
        content += given[iter] + ' || ' + compare[iter];
        content += '<br>';
        // content += "<form onsubmit='run_higher_lower_hard(); storeAnswer(this);'>";
        content += "<button id='higher' value='h' onclick='location.href = \"higher_or_lower_hard.html\"; storeAnswerEasy(this);'>Higher</button>";
        content += "<button id='lower' value='l' onclick='location.href = \"higher_or_lower_hard.html\"; storeAnswerEasy(this);'>Lower</button>";
        // content += '</form>';

        iter = -1;
        // content = 'You have completed, click on the <b>Next</b> button to continue';
        // content += '<br>';
        // content += "<button id='continue' onclick='location.href = \"index.html\";''>Next</button>";
    }
    doc.innerHTML = content;
    iter++;

}

function run_higher_lower_hard() {
    let given = [5, 9, 4, 13, 54, 6, 27, 11, 31, 7];
    let compare = [4, 10, 5, 15, 55, 5, 29, 10, 30, 8];
    storeTime();

    doc = document.getElementById('main');
    if (iter < given.length) {
        content = 'Please pick whether the 2nd number is higher or lower';
        content += '<br>';
        content += given[iter] + ' || ' + compare[iter];
        content += '<br>';
        // content += "<form onsubmit='run_higher_lower_hard(); storeAnswer(this);'>";
        content += "<button id='higher' value='h' onclick='run_higher_lower_hard(); storeAnswerHard(this);'>Higher</button>";
        content += "<button id='lower' value='l' onclick='run_higher_lower_hard(); storeAnswerHard(this);'>Lower</button>";
        // content += '</form>';
    }
    else {
        id = localStorage.getItem('sessionId') + '_higher_lower_hard';
        save_startTimes_list(id, answersHard);
        content = 'You have completed, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"box_clicker.html\";''>Next</button>";
    }
    doc.innerHTML = content;
    iter++;

}

function storeAnswerEasy(btn) {
    let val = btn.value;
    answersEasy.push(val);
    console.log(answersEasy);
}

function storeAnswerHard(btn) {
    let val = btn.value;
    answersHard.push(val);
    console.log(answersHard);
}