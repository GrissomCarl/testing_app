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


var startTimes = [];
var iter = 0;
var hasBegun = false;
var audio = new Audio('../Sounds/Chime.mp3');

function anagram_easy() {
  if (hasBegun == false) {
      hasBegun = true;
      createSession();
      storeTime();
      display_anagram_easy(anagram_list_easy[iter]);
  } else { // hasBegun is true
    // cherck if answer is correct
    var input = document.getElementById('anagram').value;
    var correct = (input === anagram_solution_easy[iter]);
    if (correct) { // if correct store time and increase iter
      storeTime();
      iter++;
    }
  }
  if (iter < totalCount) { // check if list is completed
    // if not completed display anagram
    display_anagram_easy(anagram_list_easy[iter]);
  } else {
    // test is complete reset values output complete content
    iter = 0;
    hasBegun = false;
    id = localStorage.getItem('sessionId') + '_easy_anagram'
    save_startTimes_list(id, startTimes);
    let doc = document.getElementById('main');
    content = '<p>You have completed this exercise. Thank You. Please press the Start button. To continue.</p>';
    content += '<button onclick="location.href=\'anagram_solver_hard.html\';">Start</button>'; 
    doc.innerHTML = content;
  }
}

function anagram_hard() {
  if (hasBegun == false) {
    hasBegun = true;
    storeTime();
    display_anagram_hard(anagram_list_hard[iter]);
  } else { // hasBegun is true
    var input = document.getElementById('anagram').value;
    var correct = (input === anagram_solution_hard[iter]);
    if (correct) {
      console.log(correct);
      storeTime();
      iter++;
    } else {
      console.log(correct);
      display_anagram_hard(anagram_list_hard[iter]);
    }
  } 
  if (iter < totalCount) {
    display_anagram_hard(anagram_list_hard[iter]);
  }
  else {
    iter = 0;
    hasBegun = false;
    id = localStorage.getItem('sessionId') + '_hard_anagram'
    save_startTimes_list(id, startTimes);
    let doc = document.getElementById('main');
    content = '<p>You have completed this exercise. Thank You.</p><p>Please press the Start button. To continue.</p>';
    content += '<button onclick="location.href=\'higher_or_lower.html\';">Start</button>';
    doc.innerHTML = content;
  }
}
const anagram_list_easy = [
  'how',
  'gel',
  'dam',
  'dad',
  'nap',
  'ape',
  'rat',
  'sue',
  'ten',
  'yap'
];

const anagram_solution_easy = [
  'who',
  'leg',
  'mad',
  'add',
  'pan',
  'pea',
  'tar',
  'use',
  'net',
  'pay'
];

const anagram_list_hard = [
  'comics',
  'dealer',
  'expect',
  'former',
  'heater',
  'fringe',
  'maples',
  'things',
  'oceans',
  'rustic'
];

const anagram_solution_hard = [
  'cosmic',
  'leader',
  'except',
  'reform',
  'reheat',
  'finger',
  'samples',
  'nights',
  'canoes',
  'citrus'
];

function storeTime() {
  var currentTime = new Date();
  var time = currentTime.getTime();
  startTimes.push(time);
}

function display_anagram_easy(word) {
  var doc = document.getElementById('main')
  var content = '<form onsubmit="anagram_easy();">';
  content += word;
  content += ': <input type="text" id="anagram" autofocus autocomplete="off" ></form>';
  doc.innerHTML = content;
}

function display_anagram_hard(word) {
  var doc = document.getElementById('main')
  var content = '<form onsubmit="anagram_hard();">';
  content += word;
  content += ': <input type="text" id="anagram" autofocus autocomplete="off"></form>';
  doc.innerHTML = content;
}