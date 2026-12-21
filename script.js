const nav = document.querySelector("nav");

console.log(nav);

nav.innerHTML =
  " <img src= 'images/logo.jpg' id='logo'> <ul id='nav-list'></ul> <button>Book a Viewing</button>";

const links = ["Home", "About", "Contact", "Apartment"];

const logo = document.getElementById("logo");
const navList = document.getElementById("nav-list")
const hero = document.getElementById("hero")

logo.classList.add("logo");

links.forEach((link) => {
  const firstlist = document.createElement("li");

  firstlist.innerHTML = `<a href='#${link.toLowerCase}'>${link}</a>`;

  navList.appendChild(firstlist);
})

hero.innerHTML = "<div><h1> Find a Home That Fits How You Live Today and Grow Tomorrow</h1></div>  <h3>Verified residential homes, modern apartments, and high-value plots in prime locations—backed by transparent titles, clear pricing, and dedicated advisors.</h3> <div><button> Explore Properties</button> <button>Talk to an Advisor</button></div> <img id= 'hero-img' />"


const heroImg =document.getElementById("hero-img")

heroImg.src ="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"


hero.classList.add("hero")