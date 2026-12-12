/*Isaiah Q
Charge

I wanted to base this one off of how the Green Lantens charge their rings.*/

let glowing = false;
let glowAmount = 0;

function setup() {

	createCanvas(800, 600);
	
	background(150, 250, 150);
}
function draw() {
	
	
	line(500, 480, 100, 480); 

	square(175, 175, 250);


	line(500,120, 100,120);

  if (glowing) {
 let green = map(mouseX, 0, 800, 100, 255);
 let size = map(mouseY, 0, 600, 150, 230);
 fill(0, green, 0);
 
 circle(300, 300, size);
  }
  noStroke();
 
  fill(0, 255, 0, 10);
  circle(300, 300, 215 + 50);

  fill(0, 255, 0, 20);
  circle(300, 300, 330 + 100);

  fill(0, 255, 0, 35);
  circle(300, 300, 280 + 150);

  fill(0, 255, 0, 60);
  circle(300, 300, 240 + 200);
  stroke(0,100,0);
  strokeWeight(50);
  fill(0,255,0);
}

function mousePressed() {
  glowing = !glowing;

}