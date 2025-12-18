
function display(input){
    document.getElementById("output").textContent = input;
}
function add(a){
    a = a + 1;
}
function subtract(a){
    a = a - 1
}
const buttonPlus = document.getElementById("button1");
const buttonMinus = document.getElementById("button2");
var x = 0;
buttonPlus.addEventListener("click", () => {
    x++;
    display(x);
});
buttonMinus.addEventListener("click", () => {
    x--;
    display(x);
});
