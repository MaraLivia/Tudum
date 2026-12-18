const card1 = document.querySelector("#card-avaliacao-1");
const card2 = document.querySelector("#card-avaliacao-2");
const card3 = document.querySelector("#card-avaliacao-3");

const nota1 = document.querySelector("#card-avaliacao-1 .nota-avaliacao");
const nota2 = document.querySelector("#card-avaliacao-2 .nota-avaliacao");
const nota3 = document.querySelector("#card-avaliacao-3 .nota-avaliacao");

const feedback1 = document.querySelector("#card-avaliacao-1 .feedback");
const feedback2 = document.querySelector("#card-avaliacao-2 .feedback");
const feedback3 = document.querySelector("#card-avaliacao-3 .feedback");

const iconeLogo = document.querySelector(".logo svg");

const seletorFundo = document.querySelector("#fundo-avaliacao");
const btnDestacar = document.querySelector("#btn-destacar");
const btnRestaurar = document.querySelector("#btn-restaurar");

function mudarFundoCard() {
  card1.style.backgroundColor = seletorFundo.value;
  card2.style.backgroundColor = seletorFundo.value;
  card3.style.backgroundColor = seletorFundo.value;
}

function destacarCard() {
  card1.style.color = "#111111";
  card2.style.color = "#111111";
  card3.style.color = "#111111";

  feedback1.style.fontWeight = "bold";
  feedback2.style.fontWeight = "bold";
  feedback3.style.fontWeight = "bold";

  nota1.style.fontWeight = "bold";
  nota2.style.fontWeight = "bold";
  nota3.style.fontWeight = "bold";

  nota1.style.color = "#ffffff";
  nota2.style.color = "#ffffff";
  nota3.style.color = "#ffffff";

  feedback1.style.color = "#ffffff";
  feedback2.style.color = "#ffffff";
  feedback3.style.color = "#ffffff";
}

function restaurarCard() {
  seletorFundo.value = "#ce3d3d";

  card1.style.backgroundColor = "";
  card2.style.backgroundColor = "";
  card3.style.backgroundColor = "";

  card1.style.color = "";
  card2.style.color = "";
  card3.style.color = "";

  card1.style.fontSize = "";
  card2.style.fontSize = "";
  card3.style.fontSize = "";

  card1.style.fontWeight = "";
  card2.style.fontWeight = "";
  card3.style.fontWeight = "";

  feedback1.style.fontWeight = "";
  feedback2.style.fontWeight = "";
  feedback3.style.fontWeight = "";

  nota1.style.color = "";
  nota2.style.color = "";
  nota3.style.color = "";

  feedback1.style.color = "";
  feedback2.style.color = "";
  feedback3.style.color = "";
}

iconeLogo.addEventListener("click", function() {
  if (iconeLogo.style.color === "rgb(217, 119, 6)") {
    iconeLogo.style.color = "#1d4ed8";
  } else if (iconeLogo.style.color === "rgb(29, 78, 216)") {
    iconeLogo.style.color = "#6d28d9";
  } else if (iconeLogo.style.color === "rgb(109, 40, 217)") {
    iconeLogo.style.color = "#ce3d3d";
  } else {
    iconeLogo.style.color = "#d97706";
  }
});

if (card1 && card2 && card3 && seletorFundo && btnDestacar && btnRestaurar) {
  seletorFundo.addEventListener("change", mudarFundoCard);
  btnDestacar.addEventListener("click", destacarCard);
  btnRestaurar.addEventListener("click", restaurarCard);
}