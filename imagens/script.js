/* =========================================
   ANIMAÇÕES DAS SEÇÕES
========================================= */

const secoes = document.querySelectorAll("main section");

const observador = new IntersectionObserver(
    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("apareceu");
            }

        });

    },
    {
        threshold: 0.08
    }
);


secoes.forEach((secao) => {

    secao.classList.add("revelar");

    observador.observe(secao);

});


/* =========================================
   BOTÃO VOLTAR AO TOPO
========================================= */

const botaoTopo = document.createElement("button");

botaoTopo.id = "voltar-topo";

botaoTopo.innerHTML = "↑";

botaoTopo.setAttribute(
    "aria-label",
    "Voltar ao topo"
);

document.body.appendChild(botaoTopo);


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        botaoTopo.classList.add("visivel");
    }

    else {
        botaoTopo.classList.remove("visivel");
    }

});


botaoTopo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   BARRA DE PROGRESSO
========================================= */

const barra = document.createElement("div");

barra.classList.add("barra-leitura");


const progresso = document.createElement("div");

progresso.classList.add("progresso-leitura");


barra.appendChild(progresso);

document.body.appendChild(barra);


window.addEventListener("scroll", () => {

    const alturaTotal =
        document.documentElement.scrollHeight -
        window.innerHeight;


    if (alturaTotal <= 0) {
        return;
    }


    const porcentagem =
        (window.scrollY / alturaTotal) * 100;


    progresso.style.width =
        porcentagem + "%";

});