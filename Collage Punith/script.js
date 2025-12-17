// HERO SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(()=>{
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
},4000);

// FILTER
function filterProducts(cat){
  document.querySelectorAll(".product-card").forEach(p=>{
    p.style.display =
      (cat==="all" || p.classList.contains(cat)) ? "flex" : "none";
  });
}

// CART
let count = localStorage.getItem("cartCount") || 0;
document.getElementById("cartCount").innerText = count;

function addToCart(){
  count++;
  localStorage.setItem("cartCount", count);
  document.getElementById("cartCount").innerText = count;
  document.getElementById("cartPopup").style.display="block";
}

function closeCart(){
  document.getElementById("cartPopup").style.display="none";
}

function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("active");
}
