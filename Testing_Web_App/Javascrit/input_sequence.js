var count = 90;
var counter;

function timer_start(){
    counter = setInterval(timer_count, 1000);
}

function timer_count() {
    count--;
    if (count <= 0) {
        clearInterval(counter);
        var doc = document.getElementById('main');
        let content = 'You have completed, click on the <b>Next</b> button to continue';
        content += '<br>';
        content += "<button id='continue' onclick='location.href = \"index.html\";''>Next</button>";
        doc.innerHTML = content;
    }
    document.getElementById("timer").innerHTML="Timer: " + count;
}