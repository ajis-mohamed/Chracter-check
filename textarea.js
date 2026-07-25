var head = document.getElementById("heading");
var message = document.getElementById("condition-heading");
var msgInput = document.getElementById("content-input");
var count = document.getElementById("letter-counting");
var warning = document.querySelector(".warning")
var max = 200;

msgInput.addEventListener("input",function(){
    var length = msgInput.value.length;
    count.textContent = `${length}/${max} characters (${200-length} remaining)`;
    if(max - length == 0){
        warning.style.display = "block"
    }
    else{
         warning.style.display = "none"
    }
});
