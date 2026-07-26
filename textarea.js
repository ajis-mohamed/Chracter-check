var head = document.getElementById("heading");
var message = document.getElementById("condition-heading");
var msgInput = document.getElementById("content-input");
var count = document.getElementById("letter-counting");
var warning = document.querySelector(".warning")
var submit = document.getElementById("clear");
var clear = document.getElementById("submit");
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

submit.addEventListener("click",function(){
    if(msgInput.value.length>1){
        alert("Submitted Successfully");
    }
});

clear.addEventListener("click",function(){
    msgInput.value = "";
});

