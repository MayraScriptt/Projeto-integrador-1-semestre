let hera, floresta, folha, forest;
let folhaCaindo = [];
let slider;

// Variáveis da Hera
let xHera, yPosicao, larguraHera, alturaHera;

// CONFIGURAÇÃO DO BOTÃO VOLTAR
let btnVoltar = {
  x: 20,
  y: 20,
  w: 110,
  h: 40,
  texto: "← Voltar"
};

// IMAGENS E SOM
function preload() {
  floresta = loadImage('img/floresta.png');
  hera = loadImage('img/hera.png');
  folha = loadImage('img/folha.png');
  
  // soundFormats movido para o preload para evitar travamentos em "Loading..."
  soundFormats('mp3');
  forest = loadSound('musi/forest.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  folha.resize(30, 30);
  forest.play();

  slider = createSlider(0, 140, 40);
  slider.position(20, height - 30);
  slider.style('width', '120px');

  for (let i = 0; i < 20; i++) {
    folhaCaindo[i] = [];
    folhaCaindo[i][0] = random(width);
    folhaCaindo[i][1] = random(height * 0.3);
    folhaCaindo[i][2] = random(0.5, 2);
  }
}

function draw() {
  background(10, 30, 20);

  // Folhas caindo
  tint(30, 70, 40);

  for (let i = 0; i < 20; i++) {
    folhaCaindo[i][1] += folhaCaindo[i][2];

    image(folha, folhaCaindo[i][0], folhaCaindo[i][1]);

    if (folhaCaindo[i][1] > height) {
      folhaCaindo[i][1] = -150;
      folhaCaindo[i][0] = random(width);
    }
  }

  // Floresta
  tint(50, 100, 70);
  image(floresta, 0, 0, width, height);

  // Hera
  noTint();

  let proporcao = hera.height / hera.width;

  larguraHera = min(width * 0.35, 300);
  alturaHera = larguraHera * proporcao;

  xHera = (width - larguraHera) / 2;
  yPosicao = height - alturaHera + 40;

  image(hera, xHera, yPosicao, larguraHera, alturaHera);

  // Linha verde
  stroke(100, 255, 100);
  strokeWeight(2);

  for (let distancia = 0; distancia < width; distancia += 2) {
    let pontoX = xHera + distancia;
    let efeitoOnda = slider.value() * sin(distancia / 20);
    let pontoY = yPosicao - (distancia * 0.5) + efeitoOnda;
    point(pontoX, pontoY);
  }

  // DESENHAR O BOTÃO DE VOLTAR
  desenharBotaoVoltar();

  // DESENHAR O TEXTO DE INSTRUÇÃO
  desenharAvisoHera();
}

// FUNÇÃO PARA DESENHAR O BOTÃO VOLTAR
function desenharBotaoVoltar() {
  push();
  rectMode(CORNER);
  
  // Detecta hover para mudar o visual e o ponteiro do mouse
  if (mouseX >= btnVoltar.x && mouseX <= btnVoltar.x + btnVoltar.w &&
      mouseY >= btnVoltar.y && mouseY <= btnVoltar.y + btnVoltar.h) {
    fill(20, 100, 50, 220); // Verde folha mais claro ao passar o mouse
    cursor(HAND);
  } else {
    fill(10, 40, 20, 200); // Verde floresta escuro semi-transparente padrão
    cursor(ARROW);
  }
  
  stroke(50, 255, 100); // Borda verde neon tóxico
  strokeWeight(2);
  rect(btnVoltar.x, btnVoltar.y, btnVoltar.w, btnVoltar.h, 8);
  
  // Texto dentro do botão
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(16);
  text(btnVoltar.texto, btnVoltar.x + btnVoltar.w / 2, btnVoltar.y + btnVoltar.h / 2);
  pop();
}

// FUNÇÃO PARA EXIBIR O TEXTO DE INSTRUÇÃO
function desenharAvisoHera() {
  push();
  textAlign(CENTER, CENTER);
  textSize(18);
  
  // Efeito neon verde atrás do texto para destacar na floresta
  fill(0, 200, 80, 180);
  text("Clique na Hera Venenosa para voltar ao Menu Inicial", width / 2 + 2, height - 65 + 2);
  
  // Texto principal
  fill(255);
  text("Clique na Hera Venenosa para voltar ao Menu Inicial", width / 2, height - 65);
  pop();
}

function mousePressed() {
  // 1. VERIFICA SE CLICOU NO BOTÃO VOLTAR (vai para tela1F)
  if (mouseX >= btnVoltar.x && mouseX <= btnVoltar.x + btnVoltar.w &&
      mouseY >= btnVoltar.y && mouseY <= btnVoltar.y + btnVoltar.h) {
    window.location.href = "tela1F.html";
    return; // Para a execução do clique aqui
  }

  // 2. VERIFICA SE CLICOU NA HERA VENENOSA (vai para o index)
  let clicouHera =
    mouseX >= xHera &&
    mouseX <= xHera + larguraHera &&
    mouseY >= yPosicao &&
    mouseY <= yPosicao + alturaHera;

  if (clicouHera) {
    window.location.href = "index.html";
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  slider.position(20, height - 30);
}