var TekenGrootte = 80;

function setup() {
  canvas = createCanvas(450,450);
  canvas.parent('processing');
  textFont("Verdana");
  textSize(14);
  noStroke();
  //noLoop();
  background('lavender');  
}

function draw() {
  fill('wheat');
  rect(0,0,width,30);
  fill('black');  
  text("mouseX:" + round(mouseX) + " mouseY:"+round(mouseY),10,20);
  frameRate(1000);
  fill('indianred');
  ellipse(mouseX,mouseY,TekenGrootte);
}