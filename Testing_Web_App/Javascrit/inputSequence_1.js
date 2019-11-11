/*
  Author: Carl Grissom
  Date: 11/10/2019
  Filename: inputSequence.js

  Description:  set of functions to run the input sequence tests.
*/

var textSequence = '';

function create_textarea_easy() {
  var content = 'Input Sequence: <b> s, l, s, l, ...<b>';
  content = '<textarea rows="10" cols="100" id="sequenceInput"></textarea>';
  document.getElementById('main').innerHTML = content;
}

function create_textarea_hard() {
  var content = 'Input Sequence: <b> inputSequence ...<b>';
  content = '<textarea rows="10" cols="100" id="sequenceInput"></textarea>';
  document.getElementById('main').innerHTML = content;
}

function wait_and_save_easy() {
  setTimeout(function () {
    end_test_easy();
  }, 30000);

}

function wait_and_save_hard() {
  setTimeout(function () {
    end_test_hard();
  }, 30000);

}

function save_textarea() {
  textSequence = document.getElementById('sequenceInput').value;
}

function end_test_easy() {
  var content = '';
  save_textarea();
  console.log(textSequence);
  content += 'Test completed, Please click <b>Next</b> to continue.<br>';
  content += "<button id='continue' onclick='location.href = \"input_sequence.html\";''>Next</button>";

  document.getElementById('main').innerHTML = content;
}

function end_test_hard() {
  var content = '';
  save_textarea();
  console.log(textSequence);
  content += 'Test completed, Please click <b>Next</b> to continue.<br>';
  content += "<button id='continue' onclick='location.href = \"index.html\";''>Next</button>";

  document.getElementById('main').innerHTML = content;
}