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


var functionCount = 0;
var startTimes = [];
var audio = new Audio('../Sounds/Chime.mp3');

function box_clicker_easy() {
    var doc = document.getElementById('main');
    var content = '';
    functionCount++;
    if (functionCount < totalCount) {
        content = "<button id='hitbox' onclick='run_box_clicker_easy();'>"
            + functionCount + "</button>";

    } else {
        content = 'You have completed, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"box_clicker_hard.html\";' style=''>Next</button>";
    }
    doc.innerHTML = content;
}

function box_clicker_hard() {
    var doc = document.getElementById('main');
    var content = '';
    functionCount++;
    if (functionCount < totalCount) {
        content = "<button id='hitbox' onclick='run_box_clicker_hard();'>"
            + functionCount + "</button>";

    } else {
        content = 'You have completed, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"input_sequence.html\";''>Next</button>";
    }
    doc.innerHTML = content;
}

function run_box_clicker_hard() {
    storeTime();
    box_clicker_hard();

    if (functionCount < totalCount) {
        (function () {
            document.getElementById('hitbox').style.height = '100px';
        })();

        (function () {
            document.getElementById('hitbox').style.width = '100px';
        })();

        (function () {
            document.getElementById('hitbox').style.top = Math.random() * (window.innerHeight - 100) + 'px';
        })();

        (function () {
            document.getElementById('hitbox').style.left = Math.random() * (window.innerWidth - 100) + 'px';
        })();

    }   else {
        id = localStorage.getItem('sessionId') + '_box_clicker_hard'
        save_startTimes_list(id, startTimes);
    }
}

function run_box_clicker_easy() {
    storeTime();
    box_clicker_easy();

    if (functionCount < totalCount) {
        (function () {
            document.getElementById('hitbox').style.height = '400px';
        })();

        (function () {
            document.getElementById('hitbox').style.width = '400px';
        })();

        (function () {
            document.getElementById('hitbox').style.top = Math.random() * (window.innerHeight - 400) + 'px';
        })();

        (function () {
            document.getElementById('hitbox').style.left = Math.random() * (window.innerWidth - 400) + 'px';
        })();

    }   else {
        id = localStorage.getItem('sessionId') + '_box_clicker_easy'
        save_startTimes_list(id, startTimes);
    }
}

