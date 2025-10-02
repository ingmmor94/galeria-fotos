//Primero accedemos a la galeria
const galeria = document.getElementById('galeria');


// Funcion que se ejecuta con los slidets (botones de abajo)
const carousel = (direccion) =>{

    // es el objeto que tenemos que pasar en la funcion de IntersectionObserver
    const opciones = {


        // este es el carousel que esta en el HTML (el espacio designado para guardar las imagenes)
root: document.querySelector('.galeria__carousel'),
rootMargin: '0px',

threshold: 0.9
    };

// Observador para el view port
const onbservador = new IntersectionObserver((entradas) =>{

// Filter nos devuelve un arreglo pero recibe un callback
// Esta variable nos sirve para saber cuantos slides tenemos visibles
const slidesVisibles = entradas.filter((entrada) =>{
// hace un tipo de forEach
// Si cada entrada es visible entonces...
    if (entrada.isIntersecting === true){
        return entrada;
    }

});

if (direccion === 'Atras'){
// Primero obtenemos el primer slide visible
const primerSlideVisible = slidesVisibles[0];

// El index del primer elemento
const indexPrimerSlideVisible = entradas.indexOf(primerSlideVisible);


// Condicional para evitar que el código se rompa en caso de no haber más imagenes hacia atras
if (indexPrimerSlideVisible >=1 ){
entradas[indexPrimerSlideVisible-1].target.scrollIntoView({
        behavior: 'smooth',
inline: 'start',
});
}







}else if (direccion === 'Adelante'){
    // primero debemos obtener el ultimo slide visible (como elemento)
    const ultimoSlideVisible = slidesVisibles[slidesVisibles.length -1];
// Ahora obtenemos el index del ultimo slide visible (como index)
const indexUltimoSlideVisible = entradas.indexOf(ultimoSlideVisible);

// Condicional para evitar que el código se rompa en caso de no haber más imagenes
if (entradas.length -1 > indexUltimoSlideVisible){


// entradas representa la información de lo que estamos observando
//indexUltimoSlideVisible +1 representa que del ultimo visible toma la siguiente imagen
//target.scrollIntoView representa que debe hacer un scroll de ese elemento hasta 
entradas[indexUltimoSlideVisible+1].target.scrollIntoView({
    
    // Este objeto de opciones dara las propiedades
    // una propiedad behavior de css que hace el desplazamiento del scroll de manera suave
    behavior: 'smooth',
    // despues indicamos donde vamos a colocar este elemento
inline: 'start',
});

}

}

//... codigo 


// repetimos el codigo indicando que estamos dejando de observar
const slides = galeria.querySelectorAll('.galeria__carousel-slide');
slides.forEach((slide) => {
onbservador.unobserve(slide)

}); 



}, opciones);

// accedemos a los elementos que tienen la clase 'galeria__carousel-slide' que serian todas las imagenes del carrousel
// muy importante, le ponemos el punto para referirnos a que estamos buscando una clase
const slides = galeria.querySelectorAll('.galeria__carousel-slide');

// con el forEach vamos a recorrer cada slide
slides.forEach((slide) => {

// Llamamos al observador y le pasamos el parametro observe que sera el el que vigile a cada slide
onbservador.observe(slide)

}); 
};
export default carousel;