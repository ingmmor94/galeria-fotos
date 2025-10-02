import cerrarGaleria from "./cerrarGaleria";
import slideClick from "./slideClick";
import { cargarAnteriorSiguiente } from "./cargarImagen";
import carousel from "./carousel";


const galeria = document.getElementById('galeria');
galeria.addEventListener('click', (e) =>{

// e.target (sirve para mostrar los detalles del evento al que se hizo el click)
//cosest('button') sirve porque en el mismo boton de cerrar galeria hay una imagen que se obtiene de internet (un svg y path)
// entonces closest busca un elemento "button" de abajo hacia arriba, el elemento padre ignorando otros elementos como lo pueden ser iconos    
const boton = e.target.closest('button');
// en este caso los botones tiene una data especifica y con eso asignaremos sus acciones segun el evento

//condicional para averiguar el data accion del boton (con dataset obtenemos el atributo personalizado de accion)
// se agrega el '?' para evitar el error que surge al dar click en los elementos que no tienen un data-accion
if (boton?.dataset?.accion === 'cerrar-galeria'){
// funcion importada desde galeria/cerrargaleria.js
    cerrarGaleria();
};

// - - - CAROUSEL SLIDE CLICK
// VERIFICAR CUANDO SE DA UN CLICK EN UNA FOTO DEL CAROUSEL

// verificar si tiene un id el dataset, si tiene entonces avanza y si no pues no
if (e.target.dataset.id){
   slideClick(e); 
};


// Boton de siguiente imagen
if (boton?.dataset?.accion === 'siguiente-imagen'){
cargarAnteriorSiguiente('siguiente');
};


// Boton de anterior imagen
if (boton?.dataset?.accion === 'anterior-imagen'){
cargarAnteriorSiguiente('anterior');
};

// CAROUSEL ADELANTE
if (boton?.dataset?.accion === 'siguiente-slide'){
carousel('Adelante')
};


// CAROUSEL ATRAS
if (boton?.dataset?.accion === 'anterior-slide'){
carousel('Atras')
};

});
