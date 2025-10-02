// aqui tendremos la funcionalidad de un click sobre un slide

// como estoy dentro de una carpeta ponemos los dos puntos seguidos para salir de la misma
import datos from './../datos/fotos';

// importamos la funcion cargar imagen 
import { cargarImagen } from './cargarImagen';

const galeria =  document.getElementById('galeria');

// slideClick la usamos en eventoGaleria y ahi tenemos toda esta funcion
const slideClick = (e) =>{
    
// Declaramos estas variables como let porque las usaremos en el forEach de abajo y sera las que usaremos para obtener la propia información tras cada iteración
    let ruta, nombre, descripcion;
    

// Como este es el valor que vamos a comparar con el id del forEach de abajo tiene que ser un valor de tipo entero para que coincida y se transforma usando (parseInt)   
const id = parseInt(e.target.dataset.id);
const categoriaActiva= galeria.dataset.categoria;

//buscar las fotografias

// datos es el archivo completo que importamos desde datos/fotos.js que es la base de datos
// . fotos es el objeto que hay en archivo datos explicado arriba
// [categoriaActiva] es el arreglo que tiene como nombre la categoria activa con la que coincide la busqueda
// El forEach es el recorrido de cada foto (objeto) y la palabra foto sola es el nombre que se le asigna a cada iteración de busqueda
datos.fotos[categoriaActiva].forEach(foto => {

// Si el id de la foto que esta recorriendo el forEach coincide con el id de la linea de código arriba descrita (const id = e.target.dataset.id;) entonces la muestra en consola   
// foto.id (el id que guarda la foto al recorrer el foreach)
// Id solito es el valor que obtuvimos arriba del valor que obtenemos con el click del evento
if (foto.id === id){
    ruta = foto.ruta;
    nombre = foto.nombre;
    descripcion = foto.descripcion;
    
};



});

//console.log(ruta, nombre, descripcion);
// Asi obtuvimos la información de la foto a la que dimos click


// heredar la funcion del archivo cargarImagen para reutilizar el codigo
cargarImagen(id, nombre, ruta, descripcion);

}

export default slideClick;