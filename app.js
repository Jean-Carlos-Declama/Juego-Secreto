// let titulo = document.querySelector("h1");
// titulo.innerHTML ="Juego del Número secreto"

// let parrafo = document.querySelector("p");
// parrafo.innerHTML = "Indica un numero del 1 al 10"

// function intentoDeUsuario(){
//      alert("Click desde el botón")
// }
let numeroSecreto = 0;
let intentos = 0;
let listaNúmerosSorteados = [];
let númeroMáximo = 10;
function asignarTextoElemento(elemento,texto){

     let elementoHTML = document.querySelector(elemento);
     elementoHTML.innerHTML = texto;
     return;
}

function verificarIntento(){
     let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
     console.log(intentos);
     // console.log(typeof(numeroDeUsuario));
     console.log(numeroSecreto);
     // console.log(typeof(numeroSecreto));
     // console.log(numeroDeUsuario);
     // console.log(numeroDeUsuario === numeroSecreto);
     if (numeroDeUsuario === numeroSecreto){
          asignarTextoElemento("p",`Acertaste el numero en el ${intentos} ${(intentos === 1) ? "intento" : "intento"}`);
          document.getElementById("reiniciar").removeAttribute("disabled")
     }else {
          //El usuario no acertó.
          if (numeroDeUsuario > numeroSecreto){
               asignarTextoElemento("p","El numero secreto es menor");
          }else {
               asignarTextoElemento("p","El numero secreto es mayor");
          }
          intentos ++;
          limpiarCaja();
     }
     return;
}

function limpiarCaja() {
     document.querySelector("#valorUsuario").value = "";
    

}
function generarNumeroSecreto() {
     let numeroGenerado = Math.floor(Math.random()*númeroMáximo)+1;
     //si ya sorteamos todos los números
     
     //Si el numero generado esta en la lista 
     
     console.log(numeroGenerado);
     console.log(listaNúmerosSorteados);

     if (listaNúmerosSorteados.length == númeroMáximo){
          asignarTextoElemento("p","Ya se sortearon todos los números posibles");
     }else{
          
     if(listaNúmerosSorteados.includes(numeroGenerado)){
          return generarNumeroSecreto();

     
     }else {
          listaNúmerosSorteados.push(numeroGenerado);
          return numeroGenerado;
     }
    

     }

}
function condicionesIniciales() {
     
asignarTextoElemento( `h1`,`juego del numero secreto`);
asignarTextoElemento( `p`,`Indique un numero del 1 al ${númeroMáximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}

function reiniciarJuego() {
 //limpiar la caja.
     limpiarCaja();
     //Indicar mensaje de intervalo de número.
     
     //General el número aleatorio.
     
     //Inicializar el número de intentos.
     condicionesIniciales();
     //Deshabilitar el botón de nuevo juego.
    document.querySelector("#reiniciar").setAttribute("disabled","true");
     
}
condicionesIniciales();