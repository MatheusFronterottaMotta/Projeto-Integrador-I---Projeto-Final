const dados = new URLSearchParams(window.location.search);
const valor = dados.get("valor");
const nome = dados.get("nome");
if (valor) document.getElementById("dados-doacao").textContent = "Doação de R$ " + Number(valor).toLocaleString("pt-BR", {minimumFractionDigits: 2}) + (nome ? " — " + nome : "");
