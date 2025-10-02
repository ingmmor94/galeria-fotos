// lo cargaremos para despues convertirlo en un array y recorrerlo para buscar la foto a la que debe ponerle el borde blanco (la que seleccione el usuario)
import data from './../datos/fotos';

const galeria = document.getElementById('galeria');
const cargarImagen = (id, nombre, ruta, descripcion) => {


 // el atributo .src es la ruta en la que se encuentra la imagen   
galeria.querySelector('.galeria__imagen').src = ruta;
galeria.querySelector('.galeria__imagen').dataset.IdImagen = id;
galeria.querySelector('.galeria__titulo').innerText = nombre;
galeria.querySelector('.galeria__descripcion-imagen-activa').innerText = descripcion;

//para obtener de que categoria estamos obteniendo la foto actual
const categoriaActual = galeria.dataset.categoria;

// para obtener todas las fotos
const fotos = data.fotos[categoriaActual];

let indexActual;
fotos.forEach((foto, index) => {
    if (foto.id === id){
        indexActual= index;
    }
});




// marcamos la imagen del carousel como activa.

// el primer if es para averiguar si tenemos slide cuando abrimos la pagina, si esta linea no estuviera no nos arroja ninguna imagen
if(galeria.querySelectorAll('.galeria__carousel-slide').length > 0){
    
// Eliminamos la clase active de cualquier slide que tengamos
// para que no se queden sombreados las demas imagenes
galeria.querySelector('.galeria__carousel-slide--active').classList.remove('galeria__carousel-slide--active');


    // esta linea es para activar la clase carousel-slide--active que hace que el borde blanco se ponga en la imagen a la que le dimos click
    galeria.querySelectorAll('.galeria__carousel-slide')[indexActual].classList.add('galeria__carousel-slide--active');
}



};


const cargarAnteriorSiguiente = (direccion) => {
    // para obtener categoria actual
const categoriaActual = galeria.dataset.categoria;

// para obtener las fotos solo de la categoria actual
const fotos = data.fotos[categoriaActual];
//galeria.document.querySelector('.galeria__imagen');
const idImagenActual = parseInt(galeria.querySelector('.galeria__imagen').dataset.IdImagen);

let indexImagenActual;
fotos.forEach((foto, index) =>{
    if(foto.id === idImagenActual){
        indexImagenActual= index;
    }
});



    if (direccion === 'siguiente'){
        // el if ---if(fotos[indexImagenActual +1]){--- es para que el codigo no se rompa al llegar a la ultima foto
        if(fotos[indexImagenActual +1]){
// destructuramos la foto para cargar la funcion de cargar imagen
     const {id, nombre, ruta, descripcion} = fotos[indexImagenActual + 1]
cargarImagen(id, nombre, ruta, descripcion);
        }

    } else if (direccion === 'anterior'){
        if(fotos[indexImagenActual -1]){
const {id, nombre, ruta, descripcion} = fotos[indexImagenActual - 1]
cargarImagen(id, nombre, ruta, descripcion);
    }
}}


export {cargarImagen, cargarAnteriorSiguiente}  ;