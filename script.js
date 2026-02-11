// alert("javascript connected succesfuly");

const images = [
  "./images/bilderboken-rlwE8f8anOc-unsplash.jpg",
  "./images/dinning.jpg",
  "./images/gala3.jpg",
  "./images/gala5.jpg",
  "./images/bilderboken-rlwE8f8anOc-unsplash.jpg",
  "./images/linus-mimietz-p3UWyaujtQo-unsplash.jpg",
];

let index = 0;
const hero = document.querySelector(".hero");

function changeBackground() {
  hero.style.backgroundImage = `url(${images[index]})`;
  index = (index + 1) % images.length;
}

setInterval(changeBackground, 4000);
changeBackground();

//testimonials slide//
document.addEventListener("DOMContentLoaded", () => {
  const testimonialTrack = document.querySelector(".testimonial-track");
  const testimonialCards = document.querySelectorAll(".testimonial-card");

  if (!testimonialTrack || testimonialCards.length === 0) return;

  let testimonialIndex = 0;
  const visibleTestimonials = 2;
  const testimonialWidth = testimonialCards[0].offsetWidth + 25;

  function slideTestimonials() {
    testimonialIndex++;

    if (testimonialIndex > testimonialCards.length - visibleTestimonials) {
      testimonialIndex = 0;
    }

    testimonialTrack.style.transform = `translateX(-${testimonialIndex * testimonialWidth}px)`;
  }

  setInterval(slideTestimonials, 3500);
});
