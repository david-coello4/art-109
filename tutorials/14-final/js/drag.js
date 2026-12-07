

let camToggle; //clickable button
let cam; //camera object
let camOn = false; //is camera on?

let theAlert, theConfirm, thePrompt;


let obj1X, obj1Y;
let obj2X, obj2Y;
let obj3X, obj3Y;
let obj4X, obj4Y;
let obj5X, obj5Y;
let obj6X, obj6Y;
let obj7X, obj7Y;
let obj8X, obj8Y;
let obj9X, obj9Y;
let obj10X, obj10Y;
let obj11X, obj11Y;
let obj12X, obj12Y;
let obj13X, obj13Y;


let dragging1 = false;
let dragging2 = false;
let dragging3 = false;
let dragging4 = false;
let dragging5 = false;
let dragging6 = false;
let dragging7 = false;
let dragging8 = false;
let dragging9 = false;
let dragging10 = false;
let dragging11 = false;
let dragging12 = false;
let dragging13 = false;


let canvas;
let button;

let heart1;
let heart2;
let heart3;
let heart4;
let heart5;
let heart6;
let heart7;
let heart8;
let heart9;
let heart10;
let heart11;
let heart12;
let heart13;


let img_parts = [],
  NUM_IMAGES = 8,
  imgScale = 0.40,
  index = 0,
  btn_prev, btn_nxt,
  btnIsActive = [false, true];

let microphone;

let slider1;
let slider2;
let slider3;
let slider4;
let slider5;
let slider6;
let slider7;
let slider8;
let slider9;
let slider10;
let slider11;
let slider12;
let slider13;


async function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 0);
  canvas.style("z-index", -1);
  strokeWeight(5);
  color(0);


  alert("Oh. Hello there!")
  theConfirm=confirm("I have a question for you")
  thePrompt=prompt("How closely do you represent yourself through a virtual character?")
  console.log(thePrompt)
  theConfirm=confirm("Hmmm... I see.")
  theConfirm=confirm("Well then. Show me.")



  for (let i = 0; i < NUM_IMAGES; i++) {
    img_parts[i] = await loadImage("../14-final/images/head" + i + ".png");
  }
  frameRate(60);

  btn_prev = createButton('prev');
  btn_prev.hide();
  btn_prev.position(width - 950, height - 75);

  btn_nxt = createButton('next');
  btn_nxt.position(width - 300, height - 75);

  btn_prev.mousePressed(_ => {
    getNewImageInSequence.call(this, 'prev')
  });

  btn_nxt.mousePressed(_ => {
    getNewImageInSequence.call(this, 'nxt')
  });
  console.log('current image ' + (index + 1) + ' of ' + img_parts.length);



  button = createButton("Click here to open a drawing pad");
  button.position(50, 50);
  button.mousePressed(openWindow);

  camToggle = createButton("Click here to see yourself for reference!");
  camToggle.position(50, 100);
  camToggle.mousePressed(cameraToggle);

  //min, max, start
  slider1 = createSlider(200, 400, 150);
  slider1.position(1365, 125);

  slider2 = createSlider(100, 250, 100);
  slider2.position(1365, 175);

  slider3 = createSlider(100, 1000, 100);
  slider3.position(1365, 225);

  slider4 = createSlider(200, 1000, 150);
  slider4.position(1365, 275);

  slider5 = createSlider(200, 1000, 150);
  slider5.position(1365, 325);

  slider6 = createSlider(200, 1100, 200);
  slider6.position(1365, 375);

  slider7 = createSlider(200, 900, 200);
  slider7.position(1365, 425);

  slider8 = createSlider(200, 900, 200);
  slider8.position(1365, 475);

  slider9 = createSlider(200, 900, 200);
  slider9.position(1365, 525);

  slider10 = createSlider(200, 900, 200);
  slider10.position(1365, 575);

  slider11 = createSlider(200, 1150, 200);
  slider11.position(1365, 625);

  slider12 = createSlider(200, 1100, 200);
  slider12.position(1365, 675);

  slider13 = createSlider(200, 1150, 200);
  slider13.position(1365, 725);

  heart1 = await loadImage("../14-final/images/item1.png");
  heart2 = await loadImage("../14-final/images/item2.png");
  heart3 = await loadImage("../14-final/images/item3.png");
  heart4 = await loadImage("../14-final/images/item4.png");
  heart5 = await loadImage("../14-final/images/item5.png");
  heart6 = await loadImage("../14-final/images/item6.png");
  heart7 = await loadImage("../14-final/images/item7.png");
  heart8 = await loadImage("../14-final/images/item8.png");
  heart9 = await loadImage("../14-final/images/item9.png");
  heart10 = await loadImage("../14-final/images/item10.png");
  heart11 = await loadImage("../14-final/images/item11.png");
  heart12 = await loadImage("../14-final/images/item12.png");
  heart13 = await loadImage("../14-final/images/item13.png");

  heads = await loadImage("../14-final/images/orange3.jpg");

  obj1X = -400 + width / 2;
  obj1Y = 300 + height / 2;

  obj2X = -400 + width / 2;
  obj2Y = 150 + height / 2;

  obj3X = -400 + width / 2;
  obj3Y = 0 + height / 2;

  obj4X = -400 + width / 2;
  obj4Y = -125 + height / 2;

  obj5X = -400 + width / 2;
  obj5Y = -225 + height / 2;

  obj6X = -400 + width / 2;
  obj6Y = -325 + height / 2;

  obj7X = -200 + width / 2;
  obj7Y = -400 + height / 2;

  obj8X = -100 + width / 2;
  obj8Y = -375 + height / 2;

  obj9X = 0 + width / 2;
  obj9Y = -375 + height / 2;

  obj10X = 100 + width / 2;
  obj10Y = -375 + height / 2;

  obj11X = 225 + width / 2;
  obj11Y = -370 + height / 2;

  obj12X = 350 + width / 2;
  obj12Y = -370 + height / 2;

  obj13X = 475 + width / 2;
  obj13Y = -380 + height / 2;

}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  obj1X = width / 2;
  obj1Y = height / 2;

  obj2X = 600 + width / 2;
  obj2Y = 300 + height / 2;


}

function draw() {
  clear();
  background(21, 54, 124);
  imageMode(CENTER);

  displayImage();
  updateButtonStyle();


  fill(255, 0, 175);
  //slider pulling the value continuously in draw
  image(heart1, obj1X, obj1Y, slider1.value(), slider1.value());

  //draw object 2
  image(heart2, obj2X, obj2Y, slider2.value(), slider2.value());

  image(heart3, obj3X, obj3Y, slider3.value(), slider3.value());
  image(heart4, obj4X, obj4Y, slider4.value(), slider4.value());
  image(heart5, obj5X, obj5Y, slider5.value(), slider5.value());
  image(heart6, obj6X, obj6Y, slider6.value(), slider6.value());
  image(heart7, obj7X, obj7Y, slider7.value(), slider7.value());
  image(heart8, obj8X, obj8Y, slider8.value(), slider8.value());
  image(heart9, obj9X, obj9Y, slider9.value(), slider9.value());
  image(heart10, obj10X, obj10Y, slider10.value(), slider10.value());
  image(heart11, obj11X, obj11Y, slider11.value(), slider11.value());
  image(heart12, obj12X, obj12Y, slider12.value(), slider12.value());
  image(heart13, obj13X, obj13Y, slider13.value(), slider13.value());

}



function mousePressed() {
  //check dragging object 1
  let d1 = dist(mouseX, mouseY, obj1X, obj1Y);

  if (d1 < 50) {
    dragging1 = true;
  }

  //check dragging object 2
  let d2 = dist(mouseX, mouseY, obj2X, obj2Y);

  if (d2 < 50) {
    dragging2 = true;
  }

  let d3 = dist(mouseX, mouseY, obj3X, obj3Y);

  if (d3 < 50) {
    dragging3 = true;
  }

  let d4 = dist(mouseX, mouseY, obj4X, obj4Y);

  if (d4 < 50) {
    dragging4 = true;
  }

  let d5 = dist(mouseX, mouseY, obj5X, obj5Y);

  if (d5 < 50) {
    dragging5 = true;
  }

  let d6 = dist(mouseX, mouseY, obj6X, obj6Y);

  if (d6 < 50) {
    dragging6 = true;
  }

  let d7 = dist(mouseX, mouseY, obj7X, obj7Y);

  if (d7 < 50) {
    dragging7 = true;
  }

  let d8 = dist(mouseX, mouseY, obj8X, obj8Y);

  if (d8 < 50) {
    dragging8 = true;
  }

  let d9 = dist(mouseX, mouseY, obj9X, obj9Y);

  if (d9 < 50) {
    dragging9 = true;
  }

  let d10 = dist(mouseX, mouseY, obj10X, obj10Y);

  if (d10 < 50) {
    dragging10 = true;
  }

  let d11 = dist(mouseX, mouseY, obj11X, obj11Y);

  if (d11 < 50) {
    dragging11 = true;
  }

  let d12 = dist(mouseX, mouseY, obj12X, obj12Y);

  if (d12 < 50) {
    dragging12 = true;
  }

  let d13 = dist(mouseX, mouseY, obj13X, obj13Y);

  if (d13 < 50) {
    dragging13 = true;
  }

}

function mouseDragged() {
  if (dragging1) {
    obj1X = mouseX;
    obj1Y = mouseY;
  }

  if (dragging2) {
    obj2X = mouseX;
    obj2Y = mouseY;
  }

  if (dragging3) {
    obj3X = mouseX;
    obj3Y = mouseY;
  }

  if (dragging4) {
    obj4X = mouseX;
    obj4Y = mouseY;
  }

  if (dragging5) {
    obj5X = mouseX;
    obj5Y = mouseY;
  }

  if (dragging6) {
    obj6X = mouseX;
    obj6Y = mouseY;
  }

  if (dragging7) {
    obj7X = mouseX;
    obj7Y = mouseY;
  }

  if (dragging8) {
    obj8X = mouseX;
    obj8Y = mouseY;
  }

  if (dragging9) {
    obj9X = mouseX;
    obj9Y = mouseY;
  }

  if (dragging10) {
    obj10X = mouseX;
    obj10Y = mouseY;
  }

  if (dragging11) {
    obj11X = mouseX;
    obj11Y = mouseY;
  }

  if (dragging12) {
    obj12X = mouseX;
    obj12Y = mouseY;
  }

  if (dragging13) {
    obj13X = mouseX;
    obj13Y = mouseY;
  }

}

function mouseReleased() {
  dragging1 = false;
  dragging2 = false;
  dragging3 = false;

  dragging4 = false;
  dragging5 = false;
  dragging6 = false;
  dragging7 = false;
  dragging8 = false;
  dragging9 = false;
  dragging10 = false;
  dragging11 = false;
  dragging12 = false;
  dragging13 = false;

}


function openWindow() {
  window.open(
    "../14-final/draw.html",
    "popupWindow",
    "width=550,height=500,left=1000,top=200"
  );
}

function cameraToggle() {

  camOn = !camOn;

  if (camOn) {
    cam = createCapture(VIDEO);
    cam.position (75, 275);
    cam.size (500, 600);
  } else {
    cam.remove();
  }
}

function displayImage() {
  image(img_parts[index], width * 0.60, height * 0.49, img_parts[index].width * imgScale, img_parts[index].height * imgScale);

}

function getNewImageInSequence(btn) {

  if (btn === 'prev') {
    index--;
  } else if (btn === 'nxt') {
    index++;
  }
  if (index <= 0) {
    index = 0;
    btnIsActive[0] = false
    btnIsActive[1] = true
  } else if (index >= 7) {
    index = 7;
    btnIsActive[0] = true
    btnIsActive[1] = false
  } else {
    btnIsActive[0] = true
    btnIsActive[1] = true
  }
  // console.clear();
  console.log(`current image  ${(index + 1)} of ${img_parts.length}`);
}

function updateButtonStyle() {

  if (!btnIsActive[0]) {
    btn_nxt.show();
    btn_prev.hide();
  } else if (!btnIsActive[1]) {
    btn_prev.show();
    btn_nxt.hide();
  } else {
    btn_prev.show();
    btn_nxt.show();
  }
}