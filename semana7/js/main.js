// Ejercicio #1
/* Render de textos
A partir de un array de textos, que muestre los textos uno debajo del otro en forma dinámica */

const textos = [
    "Me encanta la forma en que me haces sentir, cómo entendés mis silencios y compartís mis risas. Cada momento a tu lado es un regalo.",
    "No buscaba nada, pero en vos lo encontré todo. Sos mi lugar favorito.",
    "Cada vez que me mirás o me abrazás, siento que todo está en orden. Te quiero un montón."
]
//console.log(textos);
const contenido = document.getElementById("contenido");
//console.log(contenido);
//contenido.innerText = "<p style='background-color:red; color:white;'>Hola a todos</p>"; // Texto plano
//contenido.innerHTML = "<p style='background-color:red; color:white; font-size:24px; padding:20px;'>Hola a todos</p>"; // Texto en html (recomendado)
//contenido.innerHTML = "<p class='frase'>Hola a todos</p>"; // Texto en html (recomendado)
//contenido.textContent = "<p style='background-color:red; color:white;'>Hola a todos</p>"; // Texto plano equivalente a innerText

const imagen = document.createElement("img");
imagen.src = "images/osito.png";
imagen.alt = "Osito Cariñoso";
imagen.width = 180;
contenido.appendChild(imagen);

// Con For
/* for (let i=0; i<textos.length; i++) {
    //contenido.innerHTML = "<p class='frase'>" + textos[i] + "</p>";
    //console.log(textos[i]);
    const parrafo = document.createElement("p"); // Crear el elemento HTML
    //console.log(parrafo);
    parrafo.innerHTML = textos[i]; // Rellenar el contenido del elemento HTML con el texto
    parrafo.className = "frase"; // Modificar su propiedad css con la clase "frase"
    contenido.appendChild(parrafo); // Adjuntar como hijo al "parrafo" recientemente creado al div "contenido"
} */

// Con forEach
/* textos.forEach(item => {
    const parrafo = document.createElement("p"); // Crear el elemento HTML
    parrafo.innerHTML = item; // Rellenar el contenido del elemento HTML con el texto
    parrafo.className = "frase"; // Modificar su propiedad css con la clase "frase"
    contenido.appendChild(parrafo); // Adjuntar como hijo al "parrafo" recientemente creado al div "contenido"
}) */

// Con for of
for (const item of textos) {
    const parrafo = document.createElement("p"); // Crear el elemento HTML
    parrafo.innerHTML = item; // Rellenar el contenido del elemento HTML con el texto
    parrafo.className = "frase"; // Modificar su propiedad css con la clase "frase"
    contenido.appendChild(parrafo); // Adjuntar como hijo al "parrafo" recientemente creado al div "contenido"
}