// importamos la informacion de las fotos para acceder a ellas 
import dataFotos from './datos/fotos';
import { cargarImagen } from './galeria/cargarImagen';

//Traer el contendor para agregarle un evento
const contenedorCategorias = document.getElementById('categorias');
const galeria = document.getElementById('galeria');
contenedorCategorias.addEventListener('click', (e)=>{
e.preventDefault();

//averiguar en que categoria se dio el click


// closest nos permite buscar elementos de abajo hacia arriba
// por ello si damamos click en algun valor que no sea etiqueta tipo a nos devuelve un null
//console.log(e.target.closest('a'))

// Acceder a la galeria

if (e.target.closest('a')){
    // accediendo a la galeria se le va a agregar una clase que es galeria--active que previamente fue programada en css que si la tenemos activa se mostrara la galeria
    galeria.classList.add('galeria--active');

// para quitar el scroll cuando se muestra la galeria
// Por eso va dentro del if
    document.body.style.overflow = 'hidden';



// Sirve para saber a que categoria le dimos click
const categoriaActiva = e.target.closest('a').dataset.categoria;

//
galeria.dataset.categoria= categoriaActiva;



//dataFotos es la variable creada a partir de importar el archivo fotos
// el .fotos es para acceder al objeto que esta dentro del archivo
const fotos = dataFotos.fotos[categoriaActiva];

// Accedemos al carrusel (es el paso 1 para reiniciarlo tras abrir y cerrar la galeria y cambiar de categoria sin que se carguen las imagenes más de una vez)
const carrusel = document.querySelector('.galeria__carousel-slides') 


// Agregar la primera foto como principal
// primero destructuramos el objeto de fotos
const {id, nombre, ruta, descripcion} = fotos[0];
// importada del archivo cargar imagen.js
// al estar en el if que encuentra el elemento 'a' mas cercano del click por eso sabe de que categoria queremos ver las imagenes
    cargarImagen(id, nombre, ruta, descripcion);



// Eliminamos todo el contenido para que quede limpio por cada vez que cerramos la galeria
carrusel.innerHTML = '';

//agregaremos las fotos con un forEach
//foto es commo lo llamaresmo tras cada iteracion
 fotos.forEach((foto) => {

// la variable va a llevar el codigo html de cada foto
    const slide = `
    <a href="#" class="galeria__carousel-slide">
	<img class="galeria__carousel-image" src="${foto.ruta}" data-id="${foto.id}" alt="" />
								</a>
                                `;
// accedemos al carrusel para tener un espacio para pegar las fotos
// el += sirve para decir: si ya tiene un slide agregale uno mas o si no tiene agregaselo aun asi
galeria.querySelector('.galeria__carousel-slides').innerHTML += slide;




 });

//agregar borde blanco a la primera foro
galeria.querySelector('.galeria__carousel-slide').classList.add('galeria__carousel-slide--active');

}
 



})