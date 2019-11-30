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
};

function save_startTimes_list(testName, timeList){
    if(storage) {
       window.localStorage.setItem(testName, JSON.stringify(timeList));
       console.log(window.localStorage.getItem(testName));
      }
    };

function check_storage(){
	if(storage) 
		{console.log('hello');
	}
};
 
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
};

function sum(total, num){
	return total + num;
}

function processTimedTest(list) {
	let listLength = list.length;
	let testTime = [];
	for (let i = 1; i < listLength; i++) {
		testTime.push((list[i] - list[i-1])/1000);
	}
	return testTime.reduce(sum);
};

function processSequenceTestEasy(list) {
	return (list.match(/sl /g) || []).length;
};

function processSequenceTestHard(list) {
	return (list.match(/ekvap /g) || []).length;
};

function processHighLowTestEasy(list) {
	let list1 = [5, 9, 4, 13, 54, 6, 27, 11, 31, 7];
    let list2 = [20, 1, 16, 3, 17, 19, 8, 29, 14, 100];
	let correct = 0;
	for (let i = 0; i < list.length; i++) {
		if (list1[i] > list2[i]) {
			if (list[i] == 'l') correct++;
		} else {
			if (list[i] == 'h') correct++;
		}
	}
	return correct;
};

function processHighLowTestHard(list) {
	let list1 = [5, 9, 4, 13, 54, 6, 27, 11, 31, 7];
    let list2 = [4, 10, 5, 15, 55, 5, 29, 10, 30, 8];
	let correct = 0;
	for (let i = 0; i < list1.length; i++) {
		if (list1[i] > list2[i]) {
			if (list[i] == 'l') correct++;
		} else {
			if (list[i] == 'h') correct++;
		}
	}
	return correct;
};

function createChart(data){
	var ctx = document.getElementById('myChart').getContext('2d');
	var myChart = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: ['Alone', 'w/ "Doll"', 'w/ Actor', 'w/ NAO'],
			datasets: [{
				label: 'Average time',
				data: data,
				backgroundColor: [
					'rgba(255, 99, 132, 0.5)',
					'rgba(54, 162, 235, 0.2)',
					'rgba(255, 206, 86, 0.2)',
					'rgba(75, 192, 192, 0.2)',
					'rgba(153, 102, 255, 0.2)',
					'rgba(255, 159, 64, 0.2)'
				],
				borderColor: [
					'rgba(255, 99, 132, 1)',
					'rgba(54, 162, 235, 1)',
					'rgba(255, 206, 86, 1)',
					'rgba(75, 192, 192, 1)',
					'rgba(153, 102, 255, 1)',
					'rgba(255, 159, 64, 1)'
				],
				borderWidth: 1
			}]
		},
		options: {
			scales: {
				yAxes: [{
					ticks: {
						beginAtZero: true
					}
				}]
			}
		}
	})
};

