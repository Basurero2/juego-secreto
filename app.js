

//funciones, no interesa en que posicion estan, Js las ejecuta cuando las llaman
let intentos = 1;
let numeroSecreto = 0;
let listaNumeroSorteados = [];

//rango elegido por el usuario
let numeroMinimo = parseInt(prompt("ingre el numero minimo del rango de numeros a sortear"));
let numeroMaximo = parseInt(prompt("ingre el numero maximo del rango de numeros a sortear"));

//cambia el texto de un elemnto HTML
function cambiarTexto(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.textContent = texto;
    return;
}


//verifica si el numero introducido acierto el numero secreto
function verificarIntentoUsuario() {
    //el getElementById devuelve un objeto y usamos un metodo .value para
    //obetener el valor de ese elemento
  
    console.log("intentos",intentos);
    let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
    if (numeroUsuario === numeroSecreto) {
        cambiarTexto("p", `acertaste el numero secreto en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (numeroUsuario < numeroSecreto) {
            cambiarTexto("p", "el numero secreto es mayor");
        } else {
            cambiarTexto("p", "el numero secreto es menor");
        }
        limpiarCaja();
    }
    intentos++;
    return;
}

//limpiar caja de metemos el numero
function limpiarCaja() {
    return document.querySelector("#valorUsuario").value = "";
}

//valor del numero secreto 
function generarNumeroSecreto(minimo, maximo) {
    let numeroSecreto = Math.floor(Math.random()*(maximo-(minimo-1))+minimo);

    console.log("numero secreto", numeroSecreto);
    console.log(listaNumeroSorteados);

    //si la lista ya se lleno con los numeros posibles
    if(listaNumeroSorteados.length == maximo - minimo + 1) {
        console.log("entre");
        cambiarTexto("p", "ya se han sorteado todos los numeros posibles, reinicie el juego");
    } else {
        //verifica si el numero secreto ya esta en la lista
        if (listaNumeroSorteados.includes(numeroSecreto)) {
            console.log("numero repetido");
            return generarNumeroSecreto(numeroMinimo, numeroMaximo);
        } else {
            //en caos de no estar en la lista se le añade
            listaNumeroSorteados.push(numeroSecreto);
            
            return numeroSecreto;
        }
    }
}


//pone en default valores del juego
function condicionesIniciales() {
    intentos = 1;
    cambiarTexto("h1", "juego del numero secreto :u");
    cambiarTexto("p", `escriba un numero del ${numeroMinimo} al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto(numeroMinimo,numeroMaximo);
    return;
}


//funcion para reiniciar todo el juego al preisnar el boton nuevo juego
function reiniciarJuego() {
    //vaciar caja
    limpiarCaja();
    //reinicia intentso
    condicionesIniciales();
    //añadir atributo diavled
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
    return;
}



condicionesIniciales();







