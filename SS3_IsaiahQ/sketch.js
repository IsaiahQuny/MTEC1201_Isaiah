/* Isaiah Q

Emerald Concepts

I wanted to make a drawing where random shapes( i wanted to use more than three, but I'm a beggar, not a chooser)
would appear on screen at random and the drawing could be reset with the click of my mouse.
*/

let shapes= [];


function setup() {
  createCanvas(800, 800);
}

function createShape() {

  let shape = {
    x: random(width),
    y: random(height),
    size: random(20, 100),
    opacity: 0,

    type : floor(random(3)),
  };
  shapes.push(shape);
}



function draw() {
  background(5,5,50);
  if (frameCount % 60 == 0) {
    createShape();
  }
  
  for (let i = 0; i < shapes.length; i++) {
    let s = shapes[i];

    s.opacity +=5;

    fill (0, 255, 0, s.opacity);

    noStroke();

    if (s.type == 0) {
      square(s.x, s.y, s.size);
    } else if (s.type == 1) {
      circle(s.x, s.y, s.size, s.size);
    } else if (s.type == 2) {
      triangle(s.x, s.y - s.size / 2, s.x - s.size / 2, s.y + s.size / 2, s.x + s.size / 2, s.y + s.size / 2);
    }
  }
}

function mousePressed() {
  shapes = [];
}
    
