const fotoPrincipal = document.getElementById("foto-principal");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach(function(miniatura) {
    miniatura.addEventListener("click", function() {
        fotoPrincipal.src = miniatura.src;
        fotoPrincipal.alt = miniatura.alt;
    });
});