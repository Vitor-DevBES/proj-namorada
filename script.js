function criarCoracoes(){
  const container = document.getElementById("hearts");
  container.innerHTML = "";
  for(let i=0; i<25; i++){
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random()*100 + "vw";
    heart.style.animationDuration = (6 + Math.random()*6) + "s";
    heart.style.width = heart.style.height = (10 + Math.random()*10) + "px";
    container.appendChild(heart);
  }
}

criarCoracoes();

function mostrarMapa(){
  document.getElementById("home").style.display="none";
  document.getElementById("map").style.display="block";
  criarCoracoes();
}

function voltarHome(){
  document.getElementById("map").style.display="none";
  document.getElementById("home").style.display="flex";
  criarCoracoes();
}

function abrirMemoria(titulo, texto, imagem) {

  const modal = document.getElementById("modal");
  const modalTitulo = document.getElementById("modalTitulo");
  const modalTexto = document.getElementById("modalTexto");
  const modalImagem = document.getElementById("modalImagem");
  const btnLer = document.getElementById("btnLer");

  modal.style.display = "flex";

  modalTitulo.innerText = titulo;
  modalTexto.innerText = texto;
  modalImagem.src = imagem;

  // Estado inicial
  modalImagem.style.display = "block";
  modalTexto.style.display = "none";
  btnLer.style.display = "inline-block";

  btnLer.onclick = function () {
    modalImagem.style.display = "none";
    modalTexto.style.display = "block";
    btnLer.style.display = "none";
  };
}

function fecharModal(){
  document.getElementById("modal").style.display="none";
}
