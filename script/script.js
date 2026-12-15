let numeroActual = "";
let valorA="";
let operador = "";
let hayResultado = false;
const teclado = document.querySelector(".teclado");
const pantalla = document.querySelector(".pantalla");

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
            return add(a,b)
        case '-':
            return subtract(a,b)
        case 'x':
            return multiply(a,b)
        case '/':
            return divide(a,b)   
        default:
            return  pantalla.textContent = "operador invalido"
    }
}


teclado.addEventListener("click", (e)=>{
    if(!e.target.matches("button"))return;

        if(e.target.matches(".digito")){
            if(hayResultado){
                numeroActual = "";
                hayResultado = false;}
            numeroActual += e.target.value
            actualizarPantalla()
        }else if(e.target.matches(".operador")){
            if(valorA!== "" && operador && numeroActual){
                numeroActual=operate(operador,Number(valorA),Number(numeroActual));
                hayResultado = false;
                actualizarPantalla()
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

                return;
            }
            if(valorA === "" || operador === "" || numeroActual=== ""){
                hayResultado = true;
                return;
            }

            hayResultado = true;
            numeroActual=operate(operador,Number(valorA),Number(numeroActual));
            valorA ="";
            operador="";
            actualizarPantalla()
        } else if(e.target.matches(".limpiar")){
            numeroActual = "";
            valorA="";
            operador = "";
            hayResultado = false;
            actualizarPantalla()
        }});
