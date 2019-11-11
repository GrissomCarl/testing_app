var count = 10;
var counter;
var doc;
var content;

function timer_start(){
    document.getElementById("timer").innerHTML="Timer: " + count;
    counter = setInterval(timer_count, 1000);
}

function timer_count() {
    count--;
    if (count <= 0) {
        clearInterval(counter);
        doc = document.getElementById('main');
        content = 'You have completed, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"index.html\";''>Next</button>";
        doc.innerHTML = content;
    }
    document.getElementById("timer").innerHTML="Timer: " + count;
}