const galeria = document.getElementById('galeria');
const cerrarGaleria = () =>{
    // remover una clase para que se cierre el contenedor de galeria
galeria.classList.remove('galeria--active');

// agregar nuevamente el scroll cuando se cierra la galeria
    document.body.style.overflow = 'visible';
}


// exportamos la funcion para ocuparla en cualquier lado y el
//default es para usar cualquier nombre
export default cerrarGaleria;