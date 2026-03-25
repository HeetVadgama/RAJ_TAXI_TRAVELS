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
let car = document.getElementById("car")?.value || "";
let seat = document.getElementById("seat")?.value || "";
let message = `Hello, I want to book a taxi.%0AName: ${name}%0APhone: ${phone}%0APickup: ${Pickup}%0ADrop: ${Drop}%0AName Of Car: ${car}%0ANumber of Seats: ${seat}%0Service: Rajkot to All Over India Airport Taxi`;
window.open(`https://wa.me/917567783629?text=${message}`);
}


  const car = document.getElementById("car");
  const traveller = document.getElementById("traveller");

  carSelect.addEventListener("change", function () {
    if (this.value === "Traveller" || this.value === "Ubrania") {
      traveller.style.display = "block";
    } else {
      car.style.display = "none";
    }
  });


  
  window.onload = function () {
    document.getElementById("car").selectedIndex = 0;
    document.getElementById("rajkotField").style.display = "none";
  };
