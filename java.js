
const campoPesquisa = document.querySelector('.campo-pesquisa');
const btnBuscar = document.getElementById('btn-buscar');

function realizarPesquisa() {
    const termo = campoPesquisa.value.trim().toLowerCase();

    if (termo === 'miguel' ) {
        window.location.href = 'pagina filtrada.html'; 
    } else {
        alert('Campanha não encontrada.');
    }
}

btnBuscar.addEventListener('click', realizarPesquisa);

const btnFiltro = document.getElementById('btn-filtro');
const menuFiltro = document.getElementById('menu-filtro');
const opcaoAutoimune = document.getElementById('filtro-autoimune');

btnFiltro.addEventListener('click', function (evento) {
    evento.stopPropagation(); // Impede que o clique feche o menu imediatamente
    menuFiltro.classList.toggle('ativo');
});

opcaoAutoimune.addEventListener('click', function () {
    window.location.href = 'pagina filtrada.html'; // Ajuste para o nome exato do arquivo HTML do Miguel
});

