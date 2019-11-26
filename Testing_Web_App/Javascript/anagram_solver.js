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


function display_anagram_easy(list, iter) {
  var doc = document.getElementById('main')
  var content = '<form onsubmit="anagram_easy();">';
  content += Object.keys(list)[iter];
  content += ': <input type="text" id="anagram" autofocus autocomplete="off" ></form>';
  doc.innerHTML = content;
}

function display_anagram_hard(list, iter) {
  var doc = document.getElementById('main')
  var content = '<form onsubmit="anagram_hard();">';
  content += Object.keys(list)[iter];
  content += ': <input type="text" id="anagram" autofocus autocomplete="off" ></form>';
  doc.innerHTML = content;
}

function anagram_easy() {
  let list = anagram_list_3;
  if (hasBegun == false) {
      hasBegun = true;
      createSession();
      storeTime();
      display_anagram_easy(list, iter);
  } else { 
    // check if answer is correct
    let doc = document.getElementById('anagram');
    var correct = (doc.value === list[Object.keys(list)[iter]]);
    if (correct) {
      storeTime();
      iter++;
    }
  }
  if (iter < totalCount) { // check if list is completed
    display_anagram_easy(list, iter);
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
  let list = anagram_list_4;
  if (hasBegun == false) {
      hasBegun = true;
      createSession();
      storeTime();
      display_anagram_hard(list, iter);
  } else { 
    // check if answer is correct
    let doc = document.getElementById('anagram');
    var correct = (doc.value === list[Object.keys(list)[iter]]);
    if (correct) {
      storeTime();
      iter++;
    }
  }
  if (iter < totalCount) { // check if list is completed
    display_anagram_hard(list, iter);
  } else {
    // test is complete reset values output complete content
    iter = 0;
    hasBegun = false;
    id = localStorage.getItem('sessionId') + '_hard_anagram'
    save_startTimes_list(id, startTimes);
    let doc = document.getElementById('main');
    content = '<p>You have completed this exercise. Thank You. Please press the Start button. To continue.</p>';
    content += '<button onclick="location.href=\'higher_or_lower.html\';">Start</button>'; 
    doc.innerHTML = content;
  }
}

// function anagram_hard() {
//   let list = anagram_list_5;
//   if (hasBegun == false) {
//     hasBegun = true;
//     storeTime();
//     display_anagram_hard(list, iter);
//   } else { 
//     // check if answer is correct
//     let doc = document.getElementById('anagram');
//     var correct = (doc.value === list[Object.keys(list)[iter]]);
//     if (correct) {
//       storeTime();
//       iter++;
//     }
//   } 
//   if (iter < totalCount) {
//     display_anagram_hard(list, iter);
//   }
//   else {
//     iter = 0;
//     hasBegun = false;
//     id = localStorage.getItem('sessionId') + '_hard_anagram'
//     save_startTimes_list(id, startTimes);
//     let doc = document.getElementById('main');
//     content = '<p>You have completed this exercise. Thank You.</p><p>Please press the Start button. To continue.</p>';
//     content += '<button onclick="location.href=\'higher_or_lower.html\';">Start</button>';
//     doc.innerHTML = content;
//   }
// }

const anagram_list_3 = {
  'how': 'who', 
  'gel': 'leg', 
  'dam': 'mad', 
  'dad': 'add', 
  'nap': 'pan', 
  'ape': 'pea', 
  'rat': 'tar', 
  'sue': 'use', 
  'ten': 'net', 
  'yap': 'pay'
};

const anagram_list_4 = {
  'bury': 'ruby',
  'care': 'race',
  'doom': 'mood',
  'flog': 'golf',
  'hate': 'heat',
  'icon': 'coin',
  'leak': 'lake',
  'tool': 'loot',
  'mean': 'name',
  'cape': 'pace'
};

const anagram_list_5 = {
  'beign': 'begin',
  'cents': 'scent',
  'screw': 'crews',
  'glare': 'large',
  'eager': 'agree',
  'great': 'grate',
  'death': 'hated',
  'licks': 'slick',
  'rules': 'lures',
  'peaks': 'speak'
};

const anagram_list_6 = {
  'comics': 'cosmic',
  'dealer': 'leader',
  'expect': 'except',
  'former': 'reform',
  'heater': 'reheat',
  'maples': 'sample',
  'nights': 'things',
  'canoes': 'oceans',
  'citrus': 'rustic',
  'fringe': 'finger'
};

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

