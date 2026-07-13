/*Carrusel*/


let indice_carrusle = 0;
const slides = document.querySelectorAll('.slide');
const total_slides = slides.length
console.log(total_slides);

function cambiar_imagen(){
    slides[indice_carrusle].classList.remove('active');

    indice_carrusle = (indice_carrusle + 1) % total_slides;
    
    slides[indice_carrusle].classList.add('active');
    
    console.log(indice_carrusle)
    
}

setInterval(cambiar_imagen, 5000);
