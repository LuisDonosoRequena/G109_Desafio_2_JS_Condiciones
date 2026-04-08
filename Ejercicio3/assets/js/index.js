

//*************** Ejercicio 3 Password ************
// ************************************************
console.log("1ps");
const pw1 = "911";
const pw2 = "714";
let numero1 = document.getElementById("numero_pass1");
let numero2 = document.getElementById("numero_pass2");
let numero3 = document.getElementById("numero_pass3");
//let ingpass = document.getElementById("btn_ing_pass");
let ingpass = document.getElementById ('btn-pass'); 
console.log("2ps");

let ResulValid = document.getElementById("Resul_Validacion");

//*******
//  */
console.log("3ps");
ingpass.addEventListener("click", validaPassword);


function validaPassword() {
  console.log("4ps");
 
  //*let numpassw1 = Integer.toString(numero1.value);
  let numpassw1 = numero1.value;
  let numpassw2 = numero2.value;
  let numpassw3 = numero3.value;
  let ingpass = numpassw1 + numpassw2 + numpassw3;

  console.log(numpassw1);
  console.log(numpassw2);
  console.log(numpassw3);
  console.log(ingpass);

  if (ingpass == pw1) {

    ResulValid.textContent =  "PW 1 CORRECTA";
    //  mensaje.textContent = "password 1 correcto"
  } 
  else if (ingpass == pw2) {
    ResulValid.textContent =  "PW 2 CORRECTA";
  }
  else {
    ResulValid.textContent = "PW INCORRECTA";
  }
}


