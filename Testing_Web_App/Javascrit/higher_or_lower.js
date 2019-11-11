var count = 10;
var counter;
var doc;
var content;
var iter = 0;

function timer_start(){
    document.getElementById("timer").innerHTML="Timer: " + count;
    counter = setInterval(timer_count, 1000);
}

function timer_count() {
    count--;
    if (count <= 0) {
        clearInterval(counter);
        doc = document.getElementById('main');
        content = 'You have run out of time, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"index.html\";''>Next</button>";
        doc.innerHTML = content;
    }
    document.getElementById("timer").innerHTML="Timer: " + count;
}

function run_higher_lower_easy() {
    let given = [5, 9, 4, 13, 54, 6, 27, 11, 31, 7];
    let compare = [20, 1, 16, 3, 17, 19, 8, 29, 14, 100];

    doc = document.getElementById('main');
    if(iter < given.length){
        content = 'Please pick whether the 2nd number is higher or lower';
        content += '<br>';
        content += given[iter] + ' || ' + compare[iter];
        content += '<br>';
        content += "<button id='higher' onclick='run_higher_lower_easy();'>Higher</button>";
        content += "<button id='lower' onclick='run_higher_lower_easy();'>Lower</button>";
    }
    else {

    }
    doc.innerHTML = content;
    iter++;

}