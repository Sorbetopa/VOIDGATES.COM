const questionInput = document.getElementById("togoqu");
const shadowBox = document.getElementById("shadowbox");

questionInput.addEventListener("input", function () {
  const hasShadow = questionInput.value.toLowerCase().includes("shadow");

  if (hasShadow) {
    shadowBox.style.transform = "translateX(150px)";
  } else {
    shadowBox.style.transform = "translateX(0px)";
  }
});

document.addEventListener("keydown", function (event){

  if (event.ctrlKey){

     event.preventDefault();

  }

  if(event.keyCode == 123){

     event.preventDefault();

  }

})

document.addEventListener('contextmenu', 

     event => event.preventDefault() 

)
