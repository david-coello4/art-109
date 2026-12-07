

let bg
let canvas

async function setup() {
  bg = await loadImage("../14-final/images/head0.png");
  
  //size of canvas
  canvas = createCanvas(windowWidth, windowHeight);

  //changes position of the canvas
  canvas.position(0, 0);

  // image as background
  background(bg);

  // Set width of the lines
  strokeWeight(10);

  // Set color mode to hue-saturation-brightness (HSB)
  // colorMode(HSB);
  // colorMode(100, 100, 100);
  color(0);


  // Set screen reader accessible description
  describe('A blank canvas where the user draws by dragging the mouse');
}

function mouseDragged() {
  // Set the color based on the mouse position, and draw a line
  // from the previous position to the current position

  //this changes the colors of the line
  // let lineHue = mouseX - mouseY;
  // stroke(lineHue, 90, 90);
  line(pmouseX, pmouseY, mouseX, mouseY);
}