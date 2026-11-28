const campoPesquisa = document.querySelector('.campo-pesquisa');
const btnBuscar = document.getElementById('btn-buscar');
const btnFiltro = document.getElementById('btn-filtro');
const menuFiltro = document.getElementById('menu-filtro');
const cards = document.querySelectorAll('.container-cards .box');
const opcoesFiltro = document.querySelectorAll('.opcao-filtro');

let filtroAtual = 'todos';

function aplicarFiltros() {
    const termo = campoPesquisa.value.trim().toLowerCase();
    cards.forEach(card => {
        const texto = card.innerText.toLowerCase();
        const correspondeBusca = texto.includes(termo);
        const categoria = card.dataset.categoria || 'outros';
        const correspondeFiltro = filtroAtual === 'todos' || categoria === filtroAtual;
        card.style.display = correspondeBusca && correspondeFiltro ? '' : 'none';
    });
}

btnBuscar.addEventListener('click', aplicarFiltros);
campoPesquisa.addEventListener('input', aplicarFiltros);
campoPesquisa.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') aplicarFiltros();
});

btnFiltro.addEventListener('click', function(event) {
    event.stopPropagation();
    menuFiltro.classList.toggle('ativo');
});

opcoesFiltro.forEach(opcao => {
    opcao.addEventListener('click', function() {
        filtroAtual = opcao.dataset.filtro;
        aplicarFiltros();
        menuFiltro.classList.remove('ativo');
    });
});

document.addEventListener('click', function(event) {
    if (!menuFiltro.contains(event.target) && !btnFiltro.contains(event.target)) {
        menuFiltro.classList.remove('ativo');
    }
});

// Aplica busca/filtro combinados e mostra todas as campanhas inicialmente.
aplicarFiltros();
