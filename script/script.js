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
        case '*':
            return multiply(a,b)
        case '/':
            return divide(a,b)   
        default:
            return alert("Operador Invalido!");
    }
}

const teclado = document.querySelector(".teclado");
const pantalla = document.querySelector(".pantalla");

let numeroActual = "";

teclado.addEventListener("click", (e)=>{
    if(!e.target.matches("button"))return;

    if(e.target.matches(".digito")){
        numeroActual += e.target.value
        pantalla.textContent=numeroActual;
    }
});
