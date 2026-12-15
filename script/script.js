let numeroActual = "";
let valorA="";
let operador = "";
let hayResultado = false;


const redondear = function(resultado){
    return Number(resultado.toFixed(2));
}
const limpiarVar = function(){
    numeroActual = "";
    valorA="";
    operador = "";
    hayResultado = false;
}

const teclado = document.querySelector(".teclado");
const pantalla = document.querySelector(".pantalla");

const mensajeError = "No se puede dividir en 0";
const actualizarPantalla = function(){
    pantalla.textContent = `${valorA} ${operador} ${numeroActual}`.trim() || "0";}

actualizarPantalla();

const add = function(a,b) {
	return a + b;
};

const subtract = function(a,b) {
	return a - b;
};

const multiply = function(a,b) {
    return a * b
};

const divide = function(a, b){
    return a / b
}
const operate = function(operador,a,b){
    switch (operador) {
        case '+':
             return redondear(add(a,b));
        case '-': 
            return redondear(subtract(a,b));
            case 'x':
            return redondear(multiply(a,b));
        case '/':
            if(b===0){
               return mensajeError;
            }
            return redondear(divide(a,b));
        default:
            return  pantalla.textContent = "operador invalido"
    }
}

teclado.addEventListener("click", (e)=>{
    if(!e.target.matches("button"))return;
    
        if(e.target.matches(".digito")){
            if(hayResultado){
                numeroActual = "";
                hayResultado = false;
            }
            if(numeroActual.length<12){
            numeroActual += e.target.value
            actualizarPantalla()
            }
        }else if(e.target.matches(".operador")){
            if(valorA==="" && numeroActual===""){
                return;
            }
            if(operador!=="" && valorA !=="" && numeroActual ===""){
                operador = e.target.value;
                actualizarPantalla();
                return;
            }
            if(valorA!== "" && operador && numeroActual){
                numeroActual=operate(operador,Number(valorA),Number(numeroActual));
            }
            if(numeroActual===mensajeError){
                pantalla.textContent = mensajeError;
                limpiarVar();
                return;
            }
            hayResultado = false;
            valorA = numeroActual;
            numeroActual = "";
            operador = e.target.value;
            actualizarPantalla()
        }else if(e.target.matches(".igual")){
            if(valorA !=="" && operador && numeroActual ===""){
                numeroActual = valorA;
                valorA="" 
                operador="" 
                hayResultado = true;
                actualizarPantalla()
                return;
            }
            if(valorA === "" || operador === "" || numeroActual=== ""){
                hayResultado = true;
                return;
            }
            hayResultado = true;
            numeroActual=operate(operador,Number(valorA),Number(numeroActual));
            if(numeroActual===mensajeError){
                pantalla.textContent = mensajeError;
                limpiarVar();
                return;
            }
            valorA ="";
            operador="";
            actualizarPantalla()
        } else if(e.target.matches(".limpiar")){
            limpiarVar();
            actualizarPantalla()
        }});
