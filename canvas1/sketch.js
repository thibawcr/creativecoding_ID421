let img;

function preload() {
  // Charger une image depuis une URL ou un fichier local
  img = loadImage('CHERSOO - Moyenne.jpeg'); 
}

function setup() {
  createCanvas(500, 500);
}

function draw() {
  image(img, 0, 0, width, height);

  // Effet glitch 
  for (let i = 0; i < 850; i++) { // Nombre de fragments
    let x = floor(random(width));
    let y = floor(random(height));
    let w = floor(random(10, 40)); // Fragments 
    let h = floor(random(10, 40));

    // Décalage aléatoire
    let sx = constrain(x + random(-70, 40), 0, width - w);
    let sy = constrain(y + random(-40, 40), 0, height - h);

    let fragment = img.get(sx, sy, w, h);
    image(fragment, x, y);
  }

  // Ajout d'un filtre 
  if (frameCount % 60 === 0) {
    filter(POSTERIZE, 4);
  }
}

