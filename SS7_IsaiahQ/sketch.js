/*
IsaiahQ

Green Conondrum MK2

Something that bugged me with my SS5 is that I kinda just slapped some rectangles in there and called it a day,
so I wanted to make my while loop a little more dynamic. Hexagons are replacing the rectangles and they bounce around.
I'm not really sure if I used the class or object feature correrctly, but I certainly tried */

let shape = 1;
let amount = 20;
let fade = [];

class Hexagon {
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;

    this.speedX = random(-3,3);
    this.speedY = random(-3,3);
  }

  display() {
    fill(125, 250, 75);
    beginShape();
    for (let i = 0; i < 6; i++) {
      let angle = TWO_PI / 6 * i;
      let x = this.x + this.size * cos(angle);
      let y = this.y + this.size * sin(angle);
      vertex(x, y);
    }
    endShape(CLOSE);
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;
    
    if (this.x > width - this.size || this.x < this.size) {
      this.speedX = this.speedX * -1;
    }

    if (this.y > height - this.size || this.y < this.size) {
      this.speedY = this.speedY * -1;
    }
  }
}

let hexagons = [];




function setup() {
  createCanvas(800, 800);

   let i = 0;

  while (i < 30) {
    let x = random(width);
    let y = random(height);
    let hex = new Hexagon(x, y, 25);

    hexagons.push(new Hexagon(x, y, 25));
        i = i + 1;

    
}
}
function draw() {
  background(0);
  fill(125,250,75);
  
  for( let i = 0; i < hexagons.length; i++) {
    hexagons[i].display();
    hexagons[i].move();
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
