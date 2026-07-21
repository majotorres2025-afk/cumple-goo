const boton = document.getElementById("empezar");

const pantalla1 = document.getElementById("pantalla1");
const pantalla2 = document.getElementById("pantalla2");
const pantalla3 = document.getElementById("pantalla3");
const pantalla4 = document.getElementById("pantalla4");
const pantalla5 = document.getElementById("pantalla5");

const yo = document.getElementById("yo");
const regina = document.getElementById("regina");

const imagenYo = document.getElementById("imagenYo");
const imagenRegina = document.getElementById("imagenRegina");

const corazones = document.getElementById("corazones");

const textoCarta = document.getElementById("textoCarta");
const verRecuerdos = document.getElementById("verRecuerdos");
const verFinal = document.getElementById("verFinal");

const galeria = document.getElementById("galeria");
const paginaAnterior = document.getElementById("paginaAnterior");
const paginaSiguiente = document.getElementById("paginaSiguiente");
const numeroPagina = document.getElementById("numeroPagina");

const visor = document.getElementById("visor");
const imagenGrande = document.getElementById("imagenGrande");
const cerrarVisor = document.getElementById("cerrarVisor");

const mensajeCarta = `Hola, Goo:

Feliz cumpleaños. ❤️

Hay personas que llegan solo una vez en la vida, aunque al principio no lo sepamos. Tú eres una de ellas.

A veces pienso en lo curioso que es el tiempo. Hay personas que conoces durante años y nunca logran ocupar un lugar especial, y hay otras que llegan casi de repente y, sin darte cuenta, terminan convirtiéndose en una parte importante de ti. Tú hiciste eso conmigo.

En menos de un año pasaste de ser alguien que apenas estaba conociendo a convertirte en una de las personas más importantes de mi vida. Y, sinceramente, no cambiaría nada del camino que nos trajo hasta aquí. Porque ese camino nos ha hecho estar juntas en las malas y en las peores.

De una vez te aviso que te voy a agradecer muchas cosas.

Gracias por cada conversación que empezó con un simple “hola” y terminó con una llamada para dormir después. Gracias por las risas, por las bromas tontas que solo nosotras entendemos, por escucharme cuando mi cabeza va demasiado rápido y empiezo a pensar estupideces, y por dejarme estar para ti cuando tú también lo necesitas, aunque no siempre sea la mejor haciéndolo.

Hay algo que he aprendido contigo: las personas más valiosas no son las que están presentes solo cuando todo es fácil, sino las que deciden quedarse cuando la vida se vuelve complicada. Porque, al final, las relaciones más bonitas no se sostienen por la suerte, sino por la decisión de seguir eligiéndose.

Y quiero pensar que eso es algo que admiro profundamente de nosotras.

Cada día, incluso sin decirlo, nos elegimos. Elegimos escribirnos. Elegimos hacernos un espacio para estar juntas aunque no hagamos nada. Elegimos preguntar cómo estuvo el día de la otra. Elegimos escucharnos, apoyarnos, celebrar nuestros logros y sostenernos cuando las cosas no salen bien. Puede parecer algo pequeño, pero para mí significa muchísimo.

Las personas cambian, la vida cambia, las circunstancias cambian. Pero creo que las relaciones que realmente valen la pena son aquellas en las que dos personas siguen encontrando razones para elegirse una y otra vez. Espero que, sin importar cuánto tiempo pase, esa siga siendo nuestra historia.

Quiero que sepas que admiro la mujer que eres. Tu inteligencia, tu sensibilidad, tu fuerza, la manera en que cuidas a quienes amas y esa forma tan tuya de hacer que incluso las personas que te lastiman no se sientan solas. Ojalá nunca olvides lo mucho que vales, incluso en esos días en los que tú misma no logres verlo.

Gracias por dejarme conocerte. Gracias por confiar en mí. Gracias por permitirme formar parte de tu vida.

Esto no es solo un regalo de cumpleaños. Es un pequeño intento de guardar algunos de nuestros recuerdos, porque quiero que, cuando vuelvas a verlo dentro de algunos años, recuerdes lo felices que fuimos en este momento de nuestras vidas y el enorme cariño con el que fue hecho.

No sé qué aventuras nos esperan, cuántas fotos más llenarán esta galería o cuántas historias nos faltan por contar. Lo único que sé es que espero seguir caminando a tu lado durante mucho tiempo.

Y si algún día la vida se pone difícil, recuerda esto: no tienes que recorrer el camino sola. Mientras tú quieras, aquí tendrás a alguien que seguirá eligiéndote, una y otra vez.

Hay regalos que con el tiempo se olvidan. Espero que este no sea uno de ellos, no porque sea una página o unas fotos, sino porque quiero que cada vez que vuelvas aquí recuerdes que hubo un momento de nuestras vidas en el que alguien se sentó durante horas a crear todo esto pensando únicamente en hacerte sonreír.

Porque eso es lo que haces conmigo: haces que valga la pena dedicar tiempo, esfuerzo y cariño a las personas que amas. Y si esta página logra sacarte aunque sea una sonrisa, entonces todo habrá valido la pena.

Te quiero muchísimo, Goo.

Feliz cumpleaños. ❤️`;

const recuerdos = [
    {
        foto: "foto1.jpg",
        texto: "Nuestro primer recuerdo"
    },
    {
        foto: "foto2.jpg",
        texto: "Uno de mis d\u00edas favoritos contigo."
    },
    {
        foto: "foto3.jpg",
        texto: "Otro momento que siempre recordar\u00e9."
    },
    {
        foto: "foto4.jpg",
        texto: "Contigo cualquier lugar se siente especial."
    },
    {
        foto: "foto5.jpg",
        texto: "Una aventura m\u00e1s juntas."
    },
    {
        foto: "foto6.jpg",
        texto: "Gracias por cada sonrisa."
    },
    {
        foto: "foto7.jpg",
        texto: "Un d\u00eda que me hizo muy feliz."
    },
    {
        foto: "foto8.jpg",
        texto: "Siempre guardo este recuerdo con cari\u00f1o."
    },
    {
        foto: "foto9.jpg",
        texto: "Cada momento contigo vale la pena."
    },
    {
        foto: "foto10.jpg",
        texto: "Nunca olvidar\u00e9 este d\u00eda."
    },
    {
        foto: "foto11.jpg",
        texto: "Otro recuerdo que me hace sonre\u00edr."
    },
    {
        foto: "foto12.jpg",
        texto: "Gracias por compartir tu vida conmigo."
    },
    {
        foto: "foto13.jpg",
        texto: "Una foto llena de felicidad."
    },
    {
        foto: "foto14.jpg",
        texto: "Cada aventura contigo es \u00fanica."
    },
    {
        foto: "foto15.jpg",
        texto: "Siempre ser\u00e1s mi lugar favorito."
    },
    {
        foto: "foto16.jpg",
        texto: "Otro recuerdo inolvidable."
    },
    {
        foto: "foto17.jpg",
        texto: "Gracias por hacer mis d\u00edas mejores."
    },
    {
        foto: "foto18.jpg",
        texto: "Aqu\u00ed empez\u00f3 otra bonita historia."
    },
    {
        foto: "foto19.jpg",
        texto: "Espero seguir creando muchos recuerdos contigo."
    },
    {
        foto: "foto20.jpg",
        texto: "Y este es solo uno de muchos momentos que espero vivir contigo."
    }
];

let paginaActual = 0;
const fotosPorPagina = 2;

boton.addEventListener("click", () => {
    pantalla1.classList.add("oculta");
    pantalla2.classList.remove("oculta");

    prepararAnimacion();
    iniciarCaminata();
});

function prepararAnimacion() {
    yo.className = "personaje";
    regina.className = "personaje";

    imagenYo.className = "";
    imagenRegina.className = "";

    imagenYo.src = "sprites/yo/idle.png";
    imagenRegina.src = "sprites/regina/idle.png";

    corazones.classList.remove("activos");
}

function iniciarCaminata() {

    let pasoActual = 1;

    imagenYo.src = "sprites/yo/walk1.png";
    imagenRegina.src = "sprites/regina/walk1.png";

    yo.classList.add("caminando");
    regina.classList.add("caminando");

    const animacionPasos = setInterval(() => {

        if (pasoActual === 1) {

            imagenYo.src = "sprites/yo/walk2.png";
            imagenRegina.src = "sprites/regina/walk2.png";

            pasoActual = 2;

        } else {

            imagenYo.src = "sprites/yo/walk1.png";
            imagenRegina.src = "sprites/regina/walk1.png";

            pasoActual = 1;

        }

    }, 300);


    setTimeout(() => {

        clearInterval(animacionPasos);

        /*
        Dejamos walk1 visible.
        Ya no intentamos cargar idle.png,
        por eso desaparecen los rectángulos.
        */

        imagenYo.src = "sprites/yo/walk1.png";
        imagenRegina.src = "sprites/regina/walk1.png";

        yo.classList.remove("caminando");
        regina.classList.remove("caminando");

        yo.classList.add("en-centro");
        regina.classList.add("en-centro");

        iniciarBeso();

    }, 3000);

}


function iniciarBeso() {

    /*
    Primero se acercan mientras todavía
    se muestran los sprites de caminar.
    */

    yo.classList.add("beso");
    regina.classList.add("beso");

    setTimeout(() => {

        /*
        Cambiamos a los sprites del beso.
        */

        imagenYo.src = "sprites/yo/kiss.png";
        imagenRegina.src = "sprites/regina/kiss.png";

        imagenYo.classList.add("sprite-beso-yo");
        imagenRegina.classList.add("sprite-beso-regina");

        corazones.classList.add("activos");

    }, 700);

    /*
    El beso permanece visible y después
    comienza una transición más rápida.
    */

    setTimeout(() => {
        pantalla2.classList.add("desvanecer");
    }, 2400);

    /*
    La carta aparece inmediatamente después
    de terminar el desvanecimiento de 0.7 segundos.
    */

    setTimeout(() => {

        pantalla2.classList.add("oculta");
        pantalla2.classList.remove("desvanecer");

        pantalla3.classList.remove("oculta");

        escribirCarta();

    }, 3150);
}



function escribirCarta() {
    textoCarta.textContent = "";

    verRecuerdos.classList.remove("mostrar-boton");
    verRecuerdos.classList.add("oculto-boton");

    let posicion = 0;
    const velocidad = 45;

    function escribirLetra() {
        if (posicion < mensajeCarta.length) {
            textoCarta.textContent += mensajeCarta.charAt(posicion);
            posicion++;
            setTimeout(escribirLetra, velocidad);
        } else {
            verRecuerdos.classList.remove("oculto-boton");
            verRecuerdos.classList.add("mostrar-boton");
        }
    }

    escribirLetra();
}

function crearAlbum() {
    galeria.innerHTML = "";

    const inicio = paginaActual * fotosPorPagina;
    const final = inicio + fotosPorPagina;
    const recuerdosDeLaPagina = recuerdos.slice(inicio, final);

    recuerdosDeLaPagina.forEach((recuerdo, indice) => {
        const numeroReal = inicio + indice + 1;

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("foto-recuerdo");

        const imagen = document.createElement("img");
        imagen.src = `img/photos/${recuerdo.foto}`;
        imagen.alt = `Recuerdo ${numeroReal}`;
        imagen.classList.add("foto-album");

        const descripcion = document.createElement("p");
        descripcion.textContent = recuerdo.texto;

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(descripcion);
        galeria.appendChild(tarjeta);
    });

    actualizarControlesAlbum();
}

function actualizarControlesAlbum() {
    const totalPaginas = Math.ceil(recuerdos.length / fotosPorPagina);

    numeroPagina.textContent =
    `P\u00e1gina ${paginaActual + 1} de ${totalPaginas}`;

    paginaAnterior.disabled = paginaActual === 0;
    paginaSiguiente.disabled = paginaActual === totalPaginas - 1;

    if (paginaActual === totalPaginas - 1) {
        verFinal.classList.remove("oculto-boton");
        verFinal.classList.add("mostrar-boton");
    } else {
        verFinal.classList.remove("mostrar-boton");
        verFinal.classList.add("oculto-boton");
    }
}

paginaSiguiente.addEventListener("click", () => {
    const totalPaginas = Math.ceil(recuerdos.length / fotosPorPagina);

    if (paginaActual < totalPaginas - 1) {
        paginaActual++;
        crearAlbum();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
});

paginaAnterior.addEventListener("click", () => {
    if (paginaActual > 0) {
        paginaActual--;
        crearAlbum();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
});

verRecuerdos.addEventListener("click", () => {
    pantalla3.classList.add("oculta");
    pantalla4.classList.remove("oculta");

    paginaActual = 0;
    crearAlbum();

    window.scrollTo({ top: 0, behavior: "smooth" });
});

verFinal.addEventListener("click", () => {
    pantalla4.classList.add("oculta");
    pantalla5.classList.remove("oculta");

    window.scrollTo({ top: 0, behavior: "smooth" });
});

galeria.addEventListener("click", (evento) => {
    if (evento.target.classList.contains("foto-album")) {
        imagenGrande.src = evento.target.src;
        imagenGrande.alt = evento.target.alt;
        visor.classList.remove("oculto");
    }
});

cerrarVisor.addEventListener("click", () => {
    visor.classList.add("oculto");
});

visor.addEventListener("click", (evento) => {
    if (evento.target === visor) {
        visor.classList.add("oculto");
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        visor.classList.add("oculto");
    }
});
