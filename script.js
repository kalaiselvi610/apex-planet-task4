const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

form.reset();

});

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.boxShadow="0 0 25px cyan";

});

card.addEventListener("mouseleave",()=>{

card.style.boxShadow="none";

});

});