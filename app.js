const formulario = document.querySelector("#formulario");
const entrada = document.querySelector("#entrada");
const resultado = document.querySelector("#resultado");
const errorBusqueda = document.querySelector("#errorBusqueda");

//RESULTADO de buscar pokemon

const buscarPokemon = async (nombre) => {
  //Se pone la variable que recibira en este caso el nombre del formulario
  try {
    if (nombre === "") {
      resultado.innerHTML = ""; //Vacea el campo al terminar la busqueda
      errorBusqueda.textContent =
        "Debes llenar el campo para hacer la busqueda";
      return; //Sale del evento para continuar
    }
    resultado.textContent = `buscando a: ${nombre}`; // Tiempo de espera de buqueda
    const respuesta = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${nombre}`,
    );
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }
    const datos = await respuesta.json();

    //Datos impresos en la pagina
    const tipos = datos.types.map((t) => t.type.name).join(", ");
    errorBusqueda.textContent = "";
    resultado.innerHTML = `
                <img src="${datos.sprites.front_default}" alt="${datos.name}">
                <h2>${datos.name}</h2>
                <p>Peso: ${datos.weight}</p>
                <p>Tipos: ${tipos}</p>
                `;
  } catch (error) {
    resultado.innerHTML = "";
    errorBusqueda.textContent = `No se puedieron cargar los datos: ${error.message}`;
  }
};

//FORMULARIO
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = entrada.value.trim().toLowerCase();
  buscarPokemon(nombre); //Nombre de pokemon que se buscara
});
