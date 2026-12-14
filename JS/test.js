var Kliks = 0;

function setup() {
  canvas = createCanvas(450,450);
  background('midnightblue');
  canvas.parent('processing');
  //noLoop();
}

function draw() {
  noStroke();
  translate(25,100);

  if (mouseIsPressed && mouseButton === LEFT) {
    Kliks += 1;
    fill('red');
  }

  else {

    fill('White')
    textSize(30);
    text("Kliks:", 10, 0);

    fill('orange');

  }

triangle(200,0, 100,200, 300,200);
}