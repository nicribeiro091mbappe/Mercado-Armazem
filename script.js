
// ANIMAÇÃO DOS ELEMENTOS AO APARECER NA TELA

const elementos = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.12
});

elementos.forEach((elemento) => {
    observador.observe(elemento);
});

// ROLAGEM SUAVE DOS LINKS DO MENU

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function(event) {
        const destino = this.getAttribute("href");

        if (destino && destino.length > 1) {
            const secao = document.querySelector(destino);

            if (secao) {
                event.preventDefault();

                secao.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});

// ANO AUTOMÁTICO NO RODAPÉ

const ano = document.querySelector("[data-ano]");

if (ano) {
    ano.textContent = new Date().getFullYear();
}
