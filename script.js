const botonInicio = document.querySelector(".hero button");
const boarding = document.querySelector(".boarding");

botonInicio.addEventListener("click", () => {

    boarding.scrollIntoView({
        behavior: "smooth"
    });

});
const botonContinuar = document.querySelector(".continuar");
const destino = document.querySelector(".destino");

botonContinuar.addEventListener("click", () => {

    destino.scrollIntoView({
        behavior: "smooth"
    });

});
const botonDescubrir = document.querySelector(".descubrir");
const galeria = document.querySelector(".hotel-galeria");

botonDescubrir.addEventListener("click", () => {

    galeria.scrollIntoView({
        behavior: "smooth"
    });

});
const fotosHotel = [
    {
        imagen:"imagenes/hotel/portada.png",
        texto:"Exterior de La Rectoria de Sant Miquel."
    },
    {
        imagen:"imagenes/hotel/exterior2.png",
        texto:"Otra vista del alojamiento."
    },
    {
        imagen:"imagenes/hotel/habitacion.png",
        texto:"Nuestro rincón durante dos noches."
    },
    {
        imagen:"imagenes/hotel/comedor.png",
        texto:"Un desayuno sin despertador."
    },
    {
        imagen:"imagenes/hotel/piscina.png",
        texto:"Un rato para desconectar."
    },
    {
        imagen:"imagenes/hotel/escalera.png",
        texto:"Cada rincón tiene encanto."
    },
    {
        imagen:"imagenes/hotel/baño.png",
        texto:"Todo preparado para disfrutar."
    }
];

let fotoActual = 0;

const imagen = document.getElementById("fotoHotel");
const descripcion = document.getElementById("descripcionHotel");

setInterval(() => {

    fotoActual = (fotoActual + 1) % fotosHotel.length;

    imagen.src = fotosHotel[fotoActual].imagen;

    descripcion.textContent = fotosHotel[fotoActual].texto;

}, 3000);
const botonVolver = document.querySelector(".volver");

botonVolver.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});
const botonesRuta = document.querySelectorAll(".elegir-ruta");
const final = document.querySelector(".final");

botonesRuta.forEach(boton => {

    boton.addEventListener("click", () => {
console.log("Botón pulsado");
        final.scrollIntoView({
            behavior: "smooth"
        });

    });

});