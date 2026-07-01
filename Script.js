const palabras = ["TE", "AMO", "MUCHO", "DORA", "❤️"];

const balloon = document.getElementById("balloon");
const texto = document.getElementById("text");
const mensajeFinal = document.getElementById("finalMessage");

let indice = 0;

function iniciarGlobo(){

    balloon.style.display = "flex";
    mensajeFinal.style.opacity = "0";

    balloon.style.transition = "none";
    balloon.style.bottom = "-180px";

    texto.innerHTML = palabras[indice];

    setTimeout(()=>{

        balloon.style.transition = "bottom 8s linear";

        balloon.style.bottom = "110%";

    },100);

    setTimeout(()=>{

        indice++;

        if(indice >= palabras.length){

            mostrarMensaje();

        }else{

            iniciarGlobo();

        }

    },8300);

}

function mostrarMensaje(){

    balloon.style.display="none";

    mensajeFinal.style.opacity="1";

    setTimeout(()=>{

        mensajeFinal.style.opacity="0";

        indice=0;

        iniciarGlobo();

    },5000);

}

window.onload = iniciarGlobo;