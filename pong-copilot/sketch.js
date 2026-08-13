// Classe Raquete
class Raquete {
  constructor(x, y, controlaMouse = false) {
    this.x = x;
    this.y = y;
    this.largura = 20;
    this.altura = 100;
    this.controlaMouse = controlaMouse;
  }

  update() {
    if (this.controlaMouse) {
      this.y = mouseY - this.altura / 2;
    } else {
      // IA do computador: acompanha a bolinha
      if (bola.y < this.y + this.altura / 2) {
        this.y -= 5;
      } else if (bola.y > this.y + this.altura / 2) {
        this.y += 5;
      }
    }

    // limitar dentro da tela
    if (this.y < 0) {
      this.y = 0;
    }
    if (this.y > height - this.altura) {
      this.y = height - this.altura;
    }
  }

  desenha() {
    fill(color(255, 255, 255));
    rect(this.x, this.y, this.largura, this.altura);
  }
}

// classe Bola
class Bola {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vX = Math.random() * 10 - 5;
    this.vY = Math.random() * 10 - 5;
    this.tamanho = 50;
  }

  update() {
    this.x += this.vX;
    this.y += this.vY;

    // se tocar na borda horizontal, reseta no meio da tela e inverte a velocidade horizontal
    if (this.x > width || this.x < 0) {
      this.x = width / 2;
      this.y = height / 2;
      this.vX *= -1;
    }
    // se tocar na borda vertical, inverte a velocidade vertical
    if (this.y > height || this.y < 0) {
      this.vY *= -1;
    }
    // colisão com as raquetes
    const raquetes = [jogador1, computador];

    for (const raquete of raquetes) {
      const colideNoX = this.x + this.tamanho / 2 > raquete.x && this.x - this.tamanho / 2 < raquete.x + raquete.largura;
      const colideNoY = this.y + this.tamanho / 2 > raquete.y && this.y - this.tamanho / 2 < raquete.y + raquete.altura;

      if (colideNoX && colideNoY) {
        this.vX *= -1;
        break;
      }
    }
  }

  desenha() {
    noStroke();
    ellipse(this.x, this.y, this.tamanho, this.tamanho);
  }
}

let bola;
let jogador1;
let computador;

// Dica: selecione todo o código com Ctrl+A e depois use Ctrl+I para pedir uma refatoração ou melhoria ao editor/IA.

// função setup do p5.js
function setup() {
  // cria o canvas com largura e altura da janela
  createCanvas(800, 500);
  bola = new Bola(200, 200);
  jogador1 = new Raquete(50, height / 2 - 50, true);
  computador = new Raquete(width - 70, height / 2 - 50, false);
}   


// função draw do p5.js
function draw() {
  // define a cor de fundo como preto
  background(20, 20, 30);
  // define a cor do traço como branco
  strokeWeight(2);
  bola.update();
  bola.desenha();
  jogador1.update();
  jogador1.desenha();
  computador.update();
  computador.desenha();     
}
