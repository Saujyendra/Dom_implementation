// getting all elements

let heading = document.getElementById("heading");

let button = document.getElementById("btn");

let input = document.getElementById("name");


// greeting button

button.addEventListener("click", function () {

    let userName = input.value;

    heading.innerText = "Hello, " + userName;

});


// red box

let redBox = document.getElementById("red");

redBox.addEventListener("click", function () {

    redBox.style.backgroundColor = "red";

});


// blue box

let blueBox = document.getElementById("blue");

blueBox.addEventListener("click", function () {

    blueBox.style.backgroundColor = "blue";

});


// green box

let greenBox = document.getElementById("green");

greenBox.addEventListener("click", function () {

    greenBox.style.backgroundColor = "green";

});


// yellow box

let yellowBox = document.getElementById("yellow");

yellowBox.addEventListener("click", function () {

    yellowBox.style.backgroundColor = "yellow";

});