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

var totalCount = 10;
var timerLength = 30;

function createSession(){
	var sessionId;
	if (storage) {
		if (localStorage.getItem('sessionId')) {
			sessionId = Number(localStorage.getItem('sessionId')) + 1;
			localStorage.setItem('sessionId', sessionId);
		} else {
			sessionId = 1;
			localStorage.setItem('sessionId', sessionId);
		}
		console.log(localStorage.getItem('sessionId'));
	}
};

// Feature detect + local reference
var storage = (function() {
	var uid = new Date;
	var result;
	try {
		localStorage.setItem(uid, uid);
		result = localStorage.getItem(uid) == uid;
		localStorage.removeItem(uid);
		return result && localStorage;
	} catch (exception) {}
}());

function storeTime() {
    var currentTime = new Date();
    var time = currentTime.getTime();
    startTimes.push(time);
}

function save_startTimes_list(testName, timeList){
    if(storage) {
       window.localStorage.setItem(testName, JSON.stringify(timeList));
       console.log(window.localStorage.getItem(testName));
      }
    };

function check_storage(){if(storage) {console.log('hello');}};
 
function displayLocalStorage(){
	let doc = document.getElementById('main');
	content = "<ul>";
	for(x = 0; x < localStorage.length; x++) {
		content += "<li>";
		content += localStorage.key(x);
		content += ' : '
		content += localStorage.getItem(localStorage.key(x));
		content += "</li>"
	}
	content += "</ul>"
	doc.innerHTML = content;
}