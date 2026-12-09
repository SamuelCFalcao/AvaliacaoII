let guarda;
let pontosPatrulha = [];
let posicaoJogador;
let velocidadeJogador = 3;

function setup() {
  createCanvas(600, 400);
  
  pontosPatrulha = [
    createVector(100, 100),
    createVector(500, 100),
    createVector(500, 300),
    createVector(100, 300)
  ];
  
  posicaoJogador = createVector(width / 2, height / 2);
  guarda = new Guarda(100, 100, pontosPatrulha);
}

function draw() {
  background(30);
  
  if (keyIsDown(LEFT_ARROW)) {
    posicaoJogador.x -= velocidadeJogador;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    posicaoJogador.x += velocidadeJogador;
  }
  if (keyIsDown(UP_ARROW)) {
    posicaoJogador.y -= velocidadeJogador;
  }
  if (keyIsDown(DOWN_ARROW)) {
    posicaoJogador.y += velocidadeJogador;
  }
  
  posicaoJogador.x = constrain(posicaoJogador.x, 8, width - 8);
  posicaoJogador.y = constrain(posicaoJogador.y, 8, height - 8);

  fill(100, 200, 250, 150);
  noStroke();
  for (let p of pontosPatrulha) {
    circle(p.x, p.y, 10);
  }
  
  fill(0, 255, 100);
  circle(posicaoJogador.x, posicaoJogador.y, 16);
  
  guarda.atualizar(posicaoJogador);
  guarda.desenhar();
}

class Guarda {
  constructor(x, y, pontosPatrulha) {
    this.posicao = createVector(x, y);
    this.velocidade = createVector(0, 0);
    this.aceleracao = createVector(0, 0);
    this.velocidadeMaxima = 2.5;
    this.forcaMaxima = 0.08;
    
    this.pontosPatrulha = pontosPatrulha;
    this.pontoAtual = 0;
    
    this.estado = "PATRULHAR";
    this.raioDeteccao = 120;
  }
  
  atualizar(jogador) {
    let percepcao = this.sentir(jogador);
    let decisao = this.pensar(percepcao);
    this.agir(decisao, jogador);
  }
  
  sentir(jogador) {
    return {
      distJogador: p5.Vector.dist(this.posicao, jogador),
      distPonto: p5.Vector.dist(this.posicao, this.pontosPatrulha[this.pontoAtual])
    };
  }
  
  pensar(percepcao) {
    if (percepcao.distJogador < this.raioDeteccao) {
      this.estado = "PERSEGUIR";
    } else {
      this.estado = "PATRULHAR";
      if (percepcao.distPonto < 15) {
        this.pontoAtual = (this.pontoAtual + 1) % this.pontosPatrulha.length;
      }
    }
    return this.estado;
  }
  
  agir(estado, jogador) {
    let alvo = (estado === "PERSEGUIR") ? jogador : this.pontosPatrulha[this.pontoAtual];
    
    let velocidadeDesejada = p5.Vector.sub(alvo, this.posicao);
    velocidadeDesejada.setMag(this.velocidadeMaxima);
    
    let forcaDirecionamento = p5.Vector.sub(velocidadeDesejada, this.velocidade);
    forcaDirecionamento.limit(this.forcaMaxima);
    
    this.aceleracao.add(forcaDirecionamento);
    this.velocidade.add(this.aceleracao);
    this.velocidade.limit(this.velocidadeMaxima);
    this.posicao.add(this.velocidade);
    this.aceleracao.mult(0);
  }
  
  desenhar() {
    noFill();
    stroke(255, this.estado === "PERSEGUIR" ? 180 : 60);
    circle(this.posicao.x, this.posicao.y, this.raioDeteccao * 2);
    
    fill(this.estado === "PERSEGUIR" ? color(255, 50, 50) : color(250, 200, 50));
    noStroke();
    circle(this.posicao.x, this.posicao.y, 24);
    
    fill(255);
    textAlign(CENTER);
    textSize(12);
    text(this.estado, this.posicao.x, this.posicao.y - 18);
  }
}
