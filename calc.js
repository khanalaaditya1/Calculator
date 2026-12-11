
let result = document.getElementById("result");
let values = document.querySelectorAll("#value");
values.forEach(function(button) {
  button.addEventListener("click", function() {
    let buttonText = button.innerText;
    result.value += buttonText;
  });
});

let clear = document.getElementById("clear");
clear.addEventListener("click", function() {
    result.value = "";
});


let equals = document.getElementById("equals");

equals.addEventListener("click", function() {
    try {
        result.value = eval(result.value);
    } 
    catch (error) {
        result.value = "Error";
    }
}); 