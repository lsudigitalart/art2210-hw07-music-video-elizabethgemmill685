let song;
let amplitude;
let started = false;
let raindrops = [];

let circleAlpha = 0;
let targetAlpha = 0;
let circleX, circleY;
let lastBeatTime = 0;
let beatThreshold = 0.18;
let beatHoldTime = 300;

function preload() {
  song = loadSound('assets/0101GhostsI.mp3'); 
}

function setup() {
  createCanvas(800, 450);
  amplitude = new p5.Amplitude();
  textAlign(CENTER, CENTER);
  textFont('Georgia');
  noStroke();

  for (let i = 0; i < 80; i++) {
    raindrops.push(new RainDrop());
  }

  circleX = random(width);
  circleY = random(height * 0.8);
}

function draw() {
  background(0);

  if (!started) {
    fill(255);
    textSize(24);
    text("Click to start animation 🎶", width / 2, height / 2);
    return;
  }

  let level = amplitude.getLevel();

  // Detect beats
  if (level > beatThreshold && millis() - lastBeatTime > beatHoldTime) {
    lastBeatTime = millis();
    circleX = random(width * 0.1, width * 0.9);
    circleY = random(height * 0.1, height * 0.8);
    targetAlpha = 255;
  }

  // Fade out smoothly after the beat
  if (millis() - lastBeatTime > beatHoldTime / 2) {
    targetAlpha = 0;
  }

  circleAlpha = lerp(circleAlpha, targetAlpha, 0.08);

  if (circleAlpha > 5) {
    let size = map(level, 0, 0.4, 130, 280);
    noStroke();
    fill(
      100 + sin(frameCount * 0.02) * 80,
      160 + cos(frameCount * 0.03) * 80,
      255,
      circleAlpha * 0.8
    );
    ellipse(circleX, circleY, size);
  }

  for (let drop of raindrops) {
    drop.update(level);
    drop.display();
  }


  // Stop after 30 seconds
  if (song.currentTime() > 30) {
    song.stop();
    noLoop();
  }
}

function mousePressed() {
  if (!started) {
    userStartAudio();
    song.play();
    started = true;
  }
}

class RainDrop {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = random(width);
    this.y = random(-200, 0);
    this.len = random(10, 20);
    this.speed = random(1, 3);
    this.alpha = random(80, 160);
  }

  update(level) {
    this.y += this.speed + map(level, 0, 0.3, 0, 1);
    if (this.y > height) this.reset();
  }

  display() {
    stroke(180, 200, 255, this.alpha);
    strokeWeight(2);
    line(this.x, this.y, this.x, this.y + this.len);
  }
}
