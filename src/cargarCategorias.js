// importamos en "dataCategorias" la informacion 
import dataCategorias from './datos/categorias';

// crea una variable llamada categorias como el {objeto del mismo nombre} que importaste en dataCategorias que a su vez trajiste de categorias.js
const {categorias} = dataCategorias;

// un div del HTML que sera el contenedor
const contenedorCategorias = document.getElementById('categorias');
// Aqui estamos desglozando el objeto para por decirlo asi convertir cada categoria en un objeto nuevo y acceder a los valores
categorias.forEach((categoria) => {
   const nuevaCategoria = document.createElement('a');
   

   // solo estamos contruyendo el elemento, no lo estamos insertando
   const plantilla = `
<img class="categoria__img" src="${categoria.imagenPortada}" alt="" />
						<div class="categoria__datos">
							<p class="categoria__nombre">${categoria.nombre}</p>
							<p class="categoria__numero-fotos">${categoria.numeroFotos} Fotos</p>
						</div>
                       `
nuevaCategoria.innerHTML = plantilla;
//agregar atributo clase al elemento nuevaCategoria "elemento <a></a>"
nuevaCategoria.classList.add('categoria');

nuevaCategoria.href= '#';

//dataset sirve para agregar atributos o propiedades personalizadas y especiales
// categoria.id = al valor de la propiedad id del objeto quetrajimos con el forEach
nuevaCategoria.dataset.categoria = categoria.id;


// agregar la categoria para hacerla visible
contenedorCategorias.append(nuevaCategoria);

});