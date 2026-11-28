const botoesValor = document.querySelectorAll('[data-valor]');
const outro = document.getElementById('outro');
const valorCustom = document.getElementById('valor-custom');
const gerar = document.getElementById('gerar');
const aviso = document.getElementById('aviso');
let valorSelecionado = null;

botoesValor.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesValor.forEach(b => b.classList.remove('selecionado'));
        outro.classList.remove('selecionado');
        botao.classList.add('selecionado');
        valorCustom.value = '';
        valorCustom.disabled = true;
        valorSelecionado = Number(botao.dataset.valor);
        aviso.textContent = '';
    });
});

outro.addEventListener('click', () => {
    botoesValor.forEach(b => b.classList.remove('selecionado'));
    outro.classList.add('selecionado');
    valorCustom.disabled = false;
    valorCustom.focus();
    valorSelecionado = null;
});

valorCustom.addEventListener('input', () => {
    valorSelecionado = Number(valorCustom.value) > 0 ? Number(valorCustom.value) : null;
});

gerar.addEventListener('click', () => {
    const nome = document.getElementById('nome').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
    const parametros = new URLSearchParams({nome, valor: valorSelecionado ? valorSelecionado.toFixed(2) : '', descricao});
    window.location.href = '../QR Code/QRCode.html?' + parametros.toString();
});