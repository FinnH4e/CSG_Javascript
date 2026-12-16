var Kliks = 0;

function setup() {
  canvas = createCanvas(1000,450);
  canvas.parent('processing');
  //noLoop();
}

function draw() {
  background('midnightblue');
  noStroke();

  translate(25,100);

  
    fill('White')
    textSize(30);
    text("Kliks:" + Kliks, 10, 0);

  if (mouseIsPressed && mouseButton === LEFT && (mouseX <= width / 2) && (mouseY <= height / 2)) {
    Kliks += 1;
    fill('rgb(175, 150, 80)');
  }

  else {

    fill('#b17e27');

  }

  // La triangle
ellipse(450,125,400);
fill('black')
// shop button
rect(900,20, 90,30)
// shop button eind

fill('black')
// Kruimeltjes
translate(450,0);
scale(2);
ellipse(-55,100, 20);

ellipse(15,125, 20);

ellipse(20,50, 20);

ellipse(-40,10, 20);

ellipse(-65,50, 20);

ellipse(25,0, 20);

ellipse(55,85, 20);
// eind kruimeltjes
}