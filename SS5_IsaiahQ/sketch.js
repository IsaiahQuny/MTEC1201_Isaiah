/*
Green conundrum

IsaiahQ

I wanted to test out how I could use a for and while loop together, and I think it went okay.
I'm a little partial to while loops, thats why I kind of put all my effort into the for loop.

Using mouse pressed, the user is able to change the shapes into either a circle or triangle, which is kind of limited
but fun to do
*/

let shape = 1;
let amount = 20;
let fade = [];



function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(0);
  fill(125,250,75);


  let i = 0;

  while (i < 30) {
    rect(30 + i * 90, 100 + i * 90, 50, 50);
    i = i + 1;
  }

  for (let i = 0; i < 20; i++) {
    if (frameCount > i * 20) {
    if (fade[i] <  255) {
      fade[i] = fade[i] + 10;
    }

     fill(125,250,75,fade[i]);
    let x = random(width);
    let y = random(height);


    if (shape === 1) {
      circle(x, y, 50);
    }
    if (shape === 2) {
      square(x, y, 50);
    }
    if (shape === 3) {
      triangle(x, y, x + 50, y + 50, x - 50, y + 50);
    }
  }
}
}

function mousePressed() {
  shape = shape + 1;

  if (shape > 3) {
    shape = 1;
  }
}
