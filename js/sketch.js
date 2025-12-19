let grille = 10;
let time = 0;
let sound;
let img8;
let amp;
let video1, video2, video3;
let moveX = 0;
let moveY = 0;
// états des effets
let effet1Play = false;
let effet3Play = false;
let effet4Play = false;
let effet2Play = false;
let effet7Play = false;
let effet8Play = false;
let effet6Play = true;
let effet5Play = true;
let video3Play = false; // ← nouvelle vidéo par-dessus


let marge = 30;


function preload() {
 sound = loadSound('sound/bicep.mp3');
  img8 = loadImage('img/vinyle.jpg');
  
}


function setup() {
 angleMode(DEGREES);
 colorMode(HSL);
 createCanvas(windowWidth, windowHeight);
img8.filter(POSTERIZE, 3)
img8.filter(INVERT)

 // --- vidéos ---
 video1 = createVideo(['img/montage1.mp4']);
 video2 = createVideo(['img/paysage.mp4']);
 video3 = createVideo(['img/nature.mp4']);   // ← nouvelle vidéo


 video1.hide();
 video2.hide();
 video3.hide(); // ← indispensable


 video1.loop();
 video2.loop();
 video3.loop(); // ← la vidéo tourne toujours en fond, même si pas affichée


 frameRate(10);
 amp = new p5.Amplitude();
}


let zoom = 0.003;
let temps = 0;
let marge1 = 60;


function draw() {
 let level = amp.getLevel();
 temps += level;
   image(video3, 0, 0, width, height)




 // ordre de superposition
  if (effet1Play) effet1();
 if (effet4Play) effet4();
 if (effet2Play) effet2();
 if (effet6Play) effet6();
 if (effet5Play) effet5();
 if (effet3Play) effet3();
 if (effet7Play) effet7();
 if (effet8Play) effet8();

 // ————————————————
 // VIDEO 3 PAR-DESSUS
 // ————————————————
 if (video3Play) {
   blendMode(BLEND);                     // mode normal
   image(video3, 0, 0, width, height);   // vidéo par-dessus tout
 }
}


function mousePressed() {
 if (!sound.isPlaying()) {
   sound.play();
 }
}


function keyPressed() {
   if (key === '1') effet1Play = !effet1Play;
 if (key === '4') effet4Play = !effet4Play;
 if (key === '5') effet2Play = !effet2Play;
 if (key === '6') effet6Play = !effet6Play;
 if (key === '7') effet5Play = !effet5Play;
 if (key === '3') effet3Play = !effet3Play;
 if (key === '9') effet7Play = !effet7Play;
if (key === '0') effet8Play = !effet8Play;
 if (key === '8') video3Play = !video3Play; // ← toggle vidéo 3
}


function windowResized() {
 resizeCanvas(windowWidth, windowHeight);
}


// ------------------------------------------
//                 EFFETS
// ------------------------------------------
function effet1() {
  for (let x = marge; x <width-marge; x+=grille) {
      for (let y = marge; y<height-marge; y+=grille) {
        // fill(random(frameCount*1.5))

         
         let seed = y*x
         //let s = noise(seed+frameCount*0.1)*grille*2
        
         /// teinte finale entre 150 et 250
         let paramX=x*zoom;
         let paramY =y*zoom;

         //let temps= level;

         let noise2d = noise(paramX,paramY,temps)*grille*2
         fill(0)
         ellipse(x,y,noise2d)
 
    }
  }
}

function effet7() {
  let grille2 = 300;
  for (let x = marge1; x < width - marge1; x += grille2) {
    for (let y = marge1; y < height - marge1; y += grille2) {

      let paramX = x * zoom / 2;
      let paramY = y * zoom / 2;
      let noise3d = 20 + noise(paramX, paramY, temps) * 360;

      // Tu peux créer un filtre basé sur noise si tu veux une condition
      let filtre = noise(paramX, paramY, temps);

      if (filtre > 0.5) {
        push();
        translate(x, y);
         // rotation moins extrême
        textSize(noise3d);
     
        fill(60, 100, 74);
        text('GLUE', 0, 0);  // par rapport au repère après translate
        pop();
         
      }
    }
  }
}

function effet8() {
     image(img8, 0, 0, width, height);
  stroke(235, 73, 25)
  for (let x = marge1; x <width-marge1; x+=grille) {
      for (let y =marge1; y<height-marge1; y+=grille) {
       
         let paramX=x*zoom;
         let paramY =y*zoom;

         let noise3d = noise(paramX,paramY,temps)*1500
         strokeWeight(1)
         push()
         translate(x,y)
         rotate(noise3d)
         line(0,0,0,grille*5)
         //square(0,0,grille)
         pop()
         
    }
  }
}

function effet3() {
  background(0)
 for (let x = marge1; x < width - marge1; x += grille) {
   for (let y = marge1; y < height - marge1; y += grille) {

      let paramX = x * zoom;
      let paramY = y * zoom;

      let noise3d = noise(paramX, paramY, temps) * 350;

     
      push();
      translate(x, y);
      rotate(noise3d);
      fill(197, 75, 44);
      ellipse(50,100, grille);
      pop();
    }
  }
}


function effet4() {
 stroke(0);
 for (let x = marge1; x < width - marge1; x += grille) {
   for (let y = marge1; y < height - marge1; y += grille) {


     let paramX = x * zoom;
     let paramY = y * zoom;
     let noise3d = noise(paramX, paramY, temps) * 360;
     let filtre = noise(paramX, paramY, temps);


     if (filtre > 0.5) {
       strokeWeight(0.5);
       push();
       translate(x, y);
       rotate(noise3d);
       line(0, 0, 0, grille * 5);
       pop();
     }
     else if (filtre > 0.4) {
       fill(62, 100, 63);
       textSize(16);
       text('G L U E', x, y); }
     else {
       fill(177, 79, 44);
       noStroke();
       square(x, y, grille);
     }
   }
 }
}


function effet2() {
  

  // --- paramètres généraux ---
  let ecart = 100; // amplitude des ondulations
  let level = amp.getLevel(); // volume actuel
  time += level * 0.7; // incrémentation du temps
  background(236, 76, 35); 

  stroke(186, 79, 49);
  noFill();

  // --- lignes ondulées ---
  for (let x = marge; x < width - marge; x += grille) {
    beginShape();
    strokeWeight(20);

    for (let y = marge; y < height - marge; y += grille) {
      let paramX = x * zoom*80;
      let paramY = y * zoom*50;

      let noise3d = noise(paramX, paramY, time);
      let offset = map(noise3d, 0, 1, -ecart, ecart); // offset correct

      vertex(x + offset, y);
    }

    endShape();
  }

  // --- ellipses optionnelles selon un filtre noise ---
  let grille2 = 300;
  for (let x = marge1; x < width - marge1; x += grille2) {
    for (let y = marge1; y < height - marge1; y += grille2) {
      let paramX = x * zoom;
      let paramY = y * zoom;
      let noise3d = noise(paramX, paramY, time);
      let filtre = noise(paramX, paramY, time);

      if (filtre > 0.5) {
        noStroke()
        push();
        translate(x, y);
        fill(60, 100, 74);
        square(50, 100, grille2); // position par rapport au translate
        pop();
      }
     push();
        translate(x, y);
         // rotation moins extrême
        textSize(noise3d);
     
        fill(60, 100, 74);
        text('GLUE', 0, 0);  // par rapport au repère après translate
        pop();
       
     }
    }
  }




function effet6() {


 // mouvement fluide de la vidéo
 let level = amp.getLevel();
 moveX += noise(temps) * 5 * level;   // déplacement sonore
 moveY += noise(temps + 1000) * 5 * level;


 let vx = (moveX % width) - width/2;
 let vy = (moveY % height) - height/2;


 // affichage vidéo 3 en mouvement


   }


function effet5() {
 blendMode(BLEND);


 for (let x = marge1; x < width - marge1; x += grille) {
   for (let y = marge1; y < height - marge1; y += grille) {


     let paramX = x * zoom;
     let paramY = y * zoom;


     let filtre = noise(paramX, paramY, temps);


     if (filtre > 0.5) {
       blendMode(REMOVE);
       noStroke();


       let w = grille;
       let h = grille;


       // Découpage vidéo 3
       image(video3, x - w / 2, y - h / 2, w, h);
     }
   }
 }


 blendMode(BLEND);
}


