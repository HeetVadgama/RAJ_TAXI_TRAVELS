AOS.init();
function toggleMenu() {
document.getElementById("nav-menu").classList.toggle("active");
}
/* Fare Calculator */
function calculateFare(){
let km = document.getElementById("km").value;
let rate = document.getElementById("car").value;
if(km === ""){
alert("Please enter distance");
return;
}
let total = km * rate;
document.getElementById("result").innerHTML = "Estimated Fare: ₹" + total;
}

/*const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navMenu");
const links = nav.querySelectorAll("a");

/* open menu */
/*toggle.addEventListener("click", () => {
nav.classList.toggle("active");
});*/

/* close menu after clicking link */
/*links.forEach(link => {
link.addEventListener("click", () => {
nav.classList.remove("active");
});
});
/*const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

setInterval(nextSlide, 4000);

const carousel = document.querySelector(".destination-carousel");
const slidesFull = document.querySelectorAll(".destination");
let index = 0;*/

const slides = document.querySelectorAll(".destination");
const dots = document.querySelectorAll(".dot");

let index = 0;

function showSlide(){

slides.forEach(slide => slide.classList.remove("active"));
dots.forEach(dot => dot.classList.remove("active"));

slides[index].classList.add("active");
dots[index].classList.add("active");

/* Mobile description update */
const title = slides[index].querySelector("h3").innerText;
const text = slides[index].querySelector("p").innerText;

document.getElementById("mobileTitle").innerText = title;
document.getElementById("mobileText").innerText = text;

index++;

if(index >= slides.length){
index = 0;
}

}

showSlide();
setInterval(showSlide,4000);
/*function slideDestinations(){
  index++;
  if(index >= slidesFull.length){
    index = 0;
  }
  carousel.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(slideDestinations, 4000);*/

/* WhatsApp Auto Message */
function sendWhatsApp(){

let name = document.getElementById("name")?.value || "";

let phone = document.getElementById("phone")?.value || "";

let Pickup = document.getElementById("Pickup")?.value || "";

let Drop = document.getElementById("Drop")?.value || "";

let seat = document.getElementById("seat")?.value || "";

/* Car Name */
let carSelect = document.getElementById("car");

let car =
carSelect.options[carSelect.selectedIndex].text;

/* WhatsApp Message */
let message =
`Hello, I want to book a taxi.%0A
Name: ${name}%0A
Phone: ${phone}%0A
Pickup: ${Pickup}%0A
Drop: ${Drop}%0A
Name Of Car: ${car}%0A
Number of Seats: ${seat}%0A
Thank you for providing this details we would appreciate your response and will connect you soon enjoy the happy ride with RAJ TAXI & TRAVELS RAJKOT.✈️🚘🚙🚍🤩`;

window.open(
`https://wa.me/917567783629?text=${message}`
);

}


const carSelect = document.getElementById("car");

const traveller = document.getElementById("traveller");

if(carSelect){

carSelect.addEventListener("change", function(){

if(
this.options[this.selectedIndex].text === "Traveller" ||
this.options[this.selectedIndex].text === "Ubrania"
){

traveller.style.display = "block";

}else{

traveller.style.display = "none";

}

});

}

  
  window.onload = function () {
    document.getElementById("car").selectedIndex = 0;
    document.getElementById("rajkotField").style.display = "none";
  };


 /* ================= TRAVEL STORIES ================= */
const storiesCarousel = document.querySelector(".stories-carousel");

const cards = document.querySelectorAll(".story-card");

const prevBtn = document.querySelector(".story-btn.prev");

const nextBtn = document.querySelector(".story-btn.next");

let currentIndex = 0;

/* Update Slider */

function updateCarousel(){

const cardWidth = cards[0].offsetWidth + 25;

/* Move slider */
storiesCarousel.style.transform =
`translateX(calc(50% - ${cardWidth/2}px - ${currentIndex * cardWidth}px))`;

/* Active card */
cards.forEach((card,index)=>{

card.classList.remove("active");

if(index === currentIndex){
card.classList.add("active");
}

});

}

/* NEXT */
nextBtn.addEventListener("click",()=>{

currentIndex++;

if(currentIndex >= cards.length){
currentIndex = 0;
}

updateCarousel();

});

/* PREVIOUS */
prevBtn.addEventListener("click",()=>{

currentIndex--;

if(currentIndex < 0){
currentIndex = cards.length - 1;
}

updateCarousel();

});

/* AUTO SLIDE */

setInterval(()=>{

currentIndex++;

if(currentIndex >= cards.length){
currentIndex = 0;
}

updateCarousel();

},4000);

/* Initial */
updateCarousel();