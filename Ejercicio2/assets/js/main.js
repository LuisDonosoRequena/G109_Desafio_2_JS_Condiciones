//***************************************************
//*************** Ejercicio 1 Borde Rojo ************
//***************************************************

function cambiaelborde(elementoid) {
  colorborde = document.querySelector("." + elementoid);
  if (document.getElementById(elementoid).classList.contains("cambiaborede")) {
    document.getElementById(elementoid).classList.remove("cambiaborede");
  } else {
    document.getElementById(elementoid).classList.add("cambiaborede");
  }
}

//*************** Ejercicio 2 stickers ************
// ************************************************

let numero_img1 = document.getElementById("numero-img1");
let numero_img2 = document.getElementById("numero-img2");
let numero_img3 = document.getElementById("numero-img3");
//let submit_button = document.getElementById("submit-btn");
let submit_button = document.querySelector ('#submit-btn' ); 
console.log("1st");
let mensaje = document.getElementById("mensaje_stickers");
console.log("2st");
//submit_button.addEventListener("click",() => {
//*************   submit_button.addEventListener("click", validatickers);

submit_button.addEventListener("click", validatickers);
function validatickers() {
  console.log("3st");
  let numimg1 = numero_img1.value;
  let numimg2 = numero_img2.value;
  let numimg3 = numero_img3.value;
  let totalstickers = Number(numimg1) + Number(numimg2) + Number(numimg3);

  console.log(numimg1);
  console.log(numimg2);
  console.log(numimg3);
  console.log(totalstickers);
  if (totalstickers > 10) {
    //   alert("Llevas demasiados stickers");

    mensaje.textContent = "Llevas demasiados stickers";
  } else {
    mensaje.textContent = "Llevas " + totalstickers + " stickers";

    //   alert("Llevas " + totalstickers +" stickers")  ;
  }
}


