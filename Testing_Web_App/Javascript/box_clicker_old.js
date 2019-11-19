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


function box_clicker() {
  var doc = document.getElementById('main');
  var content = '';
  var maxCount = 10;
  functionCount++;
  if (functionCount == 1) {
    content = create_hitbox();

  } else if ((functionCount > 1) && (functionCount < 11)) {
    document.getElementById('hitbox').innerHTML = functionCount;
    move_box_horizontal();
    move_box_vertical();
  } else {
    content = 'You have completed, click on the <b>Next</b> button to continue';
    content += '<br>';
    content += "<button id='continue' style=''>Next</button>";
  }
  doc.innerHTML = content;
}