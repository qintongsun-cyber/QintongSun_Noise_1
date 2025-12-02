let nPosX, nPosY, nSpeed, d;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(220);
  
  nPosX = 500;
  nPosY = 6500;
  
  nSpeed = 0.04
}
function draw() {
d = random(3, 15);
  
let xNoise = noise(nPosX += nSpeed);
let yNoise = noise(nPosY += nSpeed);
  
let xMove = map(xNoise,0,1,0,width);
let yMove = map(yNoise,0,1,0,height);
  
strokeWeight(1.3);
noFill();
circle(xMove,yMove,d);
  
}
