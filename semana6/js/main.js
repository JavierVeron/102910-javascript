// Crear una función que se llame CalcularEstadisticas donde va a recibir un array, con números de ganancias de los ultimos 4 cuartos de una empresa.
// Devolver un objeto con el maximo cuarto, el mínimo cuarto y el promedio.
// ENTRADA => PROCESO => SALIDA
// ARRAY => CALCULOS => OBJETO

/* function CalcularEstadisticas(numeros) {
    let minimo = 0;
    let maximo = 0;
    let suma = 0;
    let promedio = 0;
    let cantidadElementos = numeros.length;

    for (let i=0; i<cantidadElementos; i++) {
        let valor = numeros[i];

        if (minimo == 0) {
            minimo = valor;
            console.log("Inicializar el valor del mínimo", valor);
        } else if (valor < minimo) {
            minimo = valor;
            console.log("Establecer el valor del mínimo", valor);
        }

        if (maximo == 0) {
            maximo = valor;
            console.log("Inicializar el valor del máximo", valor);
        } else if (valor > maximo) {
            maximo = valor;
            console.log("Establecer el valor del máximo", valor);
        }

        suma += valor;
    }

    promedio = suma / cantidadElementos;
    const salida = {min:minimo, max:maximo, prom:promedio};

    return salida;
}

//const valores = [62578, 112193, 26468, 34455]; // Array de numeros
const valores = [10, 30, 20]; // Array de numeros
const resultado = CalcularEstadisticas(valores);
console.log(resultado); */


// Repaso de Arrays
const productos = [
    {id:1, nombre:"Gaseosa cola Coca Cola sabor original 2,25 lts", precio:6350, precioDescuento:4762.50, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/332148-1600-auto?v=639148981511530000&width=1600&height=auto&aspect=true", marca:"Coca Cola"},
    {id:2, nombre:"Gaseosa cola Pepsi Black pet 2 lts", precio:4550, precioDescuento:3640, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/792263-1600-auto?v=639045460332030000&width=1600&height=auto&aspect=true", marca:"Pepsi"},
    {id:3, nombre:"Gaseosa lima limón 7 Up sin azúcar 1,5 lts", precio:4000, precioDescuento:3200, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/795196-1600-auto?v=639047041099370000&width=1600&height=auto&aspect=true", marca:"7 Up"},
    {id:4, nombre:"Gaseosa cola Coca Cola Zero 2,5 lts", precio:5400, precioDescuento:0, imagen:"https://carrefourar.vtexassets.com/arquivos/ids/417139-1600-auto?v=638356504006730000&width=1600&height=auto&aspect=true", marca:"Coca Cola"}
]
//console.log(productos);

// Busqueda el primer elemento que coincida con la marca ingresada (tradicional sin métodos de array)
function buscar(unArray, textoBusqueda) {
    let resultado = undefined;

    for (let i=0; i<unArray.length; i++) {
        let valor = unArray[i];
        
        if (valor.marca == textoBusqueda) {
            resultado = valor;
            break;
        }
    }

    return resultado;
}

/* const texto = "Coca Cola"
const resultado = buscar(productos, texto)
console.log("Con nuestra función");
console.log(resultado);

const resultado2 = productos.find(item => item.marca == texto);
console.log("Con el método Find");
console.log(resultado2); */

// Buscar elementos que coincida con la marca
function filtrar(unArray, textoBusqueda) {
    let resultado = [];

    for (let i=0; i<unArray.length; i++) {
        let valor = unArray[i];
        
        if (valor.marca == textoBusqueda) {
            resultado.push(valor);
        }
    }

    return resultado;
}

const texto = "Coca Cola"
const resultado = filtrar(productos, texto)
console.log("Con nuestra función");
console.log(resultado);

const resultado2 = productos.filter(item => item.marca == texto);
console.log("Con el método Filter");
console.log(resultado2);

// Sneak Peak de DOM
const contenido = document.getElementById("contenido");
console.log(contenido);
contenido.innerHTML = "Clase de JavaScript";