// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Lista donde vamos a guardar los nombres
let amigos = [];

// Función para mostrar la lista de amigos en pantalla
function mostrarLista() {
    // 1. Seleccionar el elemento <ul>
    let lista = document.getElementById("listaAmigos");

    // 2. Limpiar cualquier contenido previo
    lista.innerHTML = "";

    // 3. Recorrer el array y agregar cada amigo como <li>
    amigos.forEach(function(nombre) {
        let li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

// Función para agregar un amigo a la lista
function agregarAmigo() { 
    // 1. Obtener el valor del input
    let input = document.getElementById("amigo");
    let nombre = input.value.trim(); // quitamos espacios al inicio y final 

    // 2. Validar que no esté vacío 
    if (nombre === "") {
        alert("Por favor, escribe un nombre válido");
        return;
    }

// 3. Validar que no este repetido
if (amigos.includes(nombre))  {
    alert("Ese nombre ya está en la lista");
    return;
}

    // 4. Guardar el nombre en el array
    amigos.push(nombre);

    // 5. Limpiar el campo de texto
    input.value = "";

    // 6. Mostrar la lista actualizada
    mostrarLista();
}
function sortearAmigo() {
    // 1. Verificar que haya nombres en la lista
    if (amigos.length === 0) {
        alert("No hay nombres para sortear");
        return;
    }

    // 2. Elegir un índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. Obtener el amigo en ese índice
    let amigoSecreto = amigos[indiceAleatorio];

    // 4. Mostrar el resultado en el <ul id="resultado">
    let resultadoLista = document.getElementById("resultado");
    resultadoLista.innerHTML = ""; // limpiar resultado anterior

    let li = document.createElement("li");
    li.textContent = "🎁 Tu amigo secreto es: " + amigoSecreto;
    resultadoLista.appendChild(li);
}
