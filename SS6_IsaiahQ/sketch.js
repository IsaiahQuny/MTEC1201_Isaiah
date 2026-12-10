/* Emerald Twilight, By Isaiah Quick/* 

/* I don't really know what I wanna do for this assignment, but simple wouldn't hurt me
*/

let xPos=[200, 650, 400, 500, 300, 700, 50, 150, 30, 50, 60, 90, 400, 300, 250, 250,275, 195, 165, 127, 142];
let yPos=[200, 125, 320, 650, 430, 700, 30, 550, 135, 250, 600, 790, 250, 250, 500, 125, 325, 376, 732, 475];
let sColor= ["#FFF44F",
  "#FFD700",
  "#FFFF99",
  "#F5DEB3",
  "#FFE135",
  "#FFE135",
  "#ADD8E6",
  "#87CEEB",
  "#6495ED",
  "#B0E0E6",
  "#4169E1",
  "#00BFFF",
  ];
  /* For this project, I think I want to make "stars" and then make thoe stars shimmer

  After hovering your mouse over some stars, I want them to change to green*/

let starColors = [];
let hoverColors = [];
let greenPalette = [  "#7DFA55",
  "#32CD32",
  "#00FF7F",
  "#ADFF2F",
  "#7FFF00",
  "#7CFC00",
  "#00FF00",
  "#00FA9A" ];
  //* these are the shades of green I'll use *// 

  



 function setup() {
   createCanvas(800, 800);
   for (let i = 0; i < xPos.length; i++) {
    starColors[i] = random(sColor);
    hoverColors[i] = random(greenPalette);
   }

 }


 

 function draw() {
    background(5,5,30);

  for (let i = 0; i < xPos.length; i++) {
    
//* this'll make the stars color random 
    if (frameCount % 120 == 0) {
      starColors[i] = random(sColor);
    }

    fill(starColors[i]);
    noStroke();
//* This'll change the star's color once your mouse is over it. 
    if (dist(mouseX, mouseY, xPos[i], yPos[i]) < 205) {
      fill(hoverColors[i]);
    } else {
      fill(starColors[i]);
    }

   
   
    circle(xPos[i], yPos[i], 50);

  }
  
   
   
   

   
   }

 
