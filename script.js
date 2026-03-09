let button = document.getElementById("button");

let gradients = [
  "linear-gradient(to right, red, blue)",
  "linear-gradient(to right, purple, pink)",
  "linear-gradient(to right, green, yellow)",
  "linear-gradient(to right, orange, red)",
  "linear-gradient(to right, cyan, blue)",
];

button.onclick = function () {
  let randomNumber = Math.floor(Math.random() * gradients.length);

  document.body.style.background = gradients[randomNumber];
};
let changeImg = document.getElementById("changeImg");
let Images = [
  "https://images.unsplash.com/photo-1772415912163-bd5fe16b8ff0?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1768834582204-3430797f89be?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1772289935663-80aa987be656?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDh8Ym84alFLVGFFMFl8fGVufDB8fHx8fA%3D%3D",
];

changeImg.onclick = function () {
  let randomImg = Math.floor(Math.random() * Images.length);

  document.body.style.background = "url('" + Images[randomImg] + "')";
};
