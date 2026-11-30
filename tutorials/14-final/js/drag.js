
let canvas;
let button;


var dragging = false; // Is the object being dragged?
var rollover = false; // Is the mouse over the ellipse?

var x, y, w, h; // Location and size
var offsetX, offsetY; // Mouseclick offset

let headX = 100
let headY = 100;

let bodyX = 100;
let bodyY = 100;

let head1;
let body1;

async function setup() {
    canvas = createCanvas(windowWidth, windowHeight);
    canvas.position(0, 0);

    head1 = await loadImage('../14-final/images/orange2.jpg.webp');
    body1 = await loadImage('../14-final/images/orange3.jpg');

//   background(50);

//   image(head1, 0, 0);
//   image(head1, x, y, 350, 250);
//   image(body1, x, y, 350, 225);

// //   image(body1, 0, 0);
  
  
    // Starting location
    x = 100;
    y = 100;
  
    // Dimensions
    w = 100;
    h = 100;


    button = createButton("drawing pad");
    button.position(50, 50);

    button.mousePressed(openWindow);
    
  
  }


function draw() {
    clear();
    // background(0);


    image(head1, x, y, w, h);
    image(body1, x, y, w, h);
  
  //   image(body1, 0, 0);
    

  // Is mouse over object
  if (mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h) {
    rollover = true;
  } else {
    rollover = false;
  }

  // Adjust location if being dragged
  if (dragging) {
    x = mouseX + offsetX;
    y = mouseY + offsetY;
  }

}

function mousePressed() {

    if (mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h) {
      dragging = true;
  
      offsetX = x - mouseX;
      offsetY = y - mouseY;
    }
    
  
  }
  
  
  function mouseReleased() {
    // Quit dragging
    dragging = false;
  }


//   function mouseDragged() {
//     // Set the color based on the mouse position, and draw a line
//     // from the previous position to the current position
//     let lineHue = mouseX - mouseY;
//     stroke(lineHue, 90, 90);
//     line(pmouseX, pmouseY, mouseX, mouseY);
//   }


  function openWindow() {
    window.open(
      "../14-final/draw.html",
      "popupWindow",
      "width=500,height=500,left=1000,top=200"
    );
  }