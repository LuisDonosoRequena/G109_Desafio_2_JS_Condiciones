//***************************************************
//*************** Ejercicio 1 Borde Rojo ************
//***************************************************




let  bordeimagen = false
const img = document.querySelector('img')
  console.log(bordeimagen)
console.log(bordeimagen)
img.addEventListener('click',() =>  { 
   console.log('click')
   if (bordeimagen === false) { 
    console.log(bordeimagen)
    img.style.border = 'solid red 5px'
    bordeimagen= true
   } else { 
    document.getElementById("img1").style.border = 'none';
    bordeimagen= false
    }
  console.log(bordeimagen)
})




// colorborde = document.querySelector(elementoid);
//let imgborde  = document.getElementById ('img1'); 


// mgborde.addEventListener("click", cambiaelborde(img1));

//*function cambiaelborde(elementoid) {

// console.log("1");

// let borde = document.querySelector(".img1")

///   LL  borde.addEventListener("click", myfunction);
///   LL function myfunction() {
///   LL function myfunction() {


 ///   LL  borde.classList.borde('cambiadeborde');


  //document.getElementById("img1").style;
  //list.add("cambiadeborde");
//  document.getElementById("img1").classList.add("cambiadeborde");
 
///   LL   console.log("4");
  // const list = document.getElementById("img1").classList.add("cambiadeborde");
 // list.add("cambiadeborde");

 //  document.getElementById("img1").classList.add("cambiadeborde");
//  list.add("cambiadeborde");
///   LL   console.log("img1");
 // colorborde = document.querySelector(elementoid);
 ///   LL console.log("2");
 // const list = document.getElementById("img1").classList.add("cambiadeborde");
  //list.add("cambiadeborde");
 ///   LL  console.log("3");


 ///   LL  }


 //* document.getElementById(elementoid).classList.remove("cambiaelborde");

  
//*  if (document.getElementById(elementoid).classList.contains("cambiaelborde")) {
//* document.getElementById(elementoid).classList.remove("cambiaelborde");
//*  } else {
//*    document.getElementById(elementoid).classList.add("cambiaelborde");
//*  }
