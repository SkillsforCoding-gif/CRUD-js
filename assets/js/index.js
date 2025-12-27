// ^ Write your JavaScript code here
var Allsections = document.querySelectorAll("section");
var AllLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
  scrollSpy();
});


scrollSpy();


function scrollSpy() {
  var taregetSection;

  for (let i = 0; i < Allsections.length; i++) {
    if (this.scrollY >= Allsections[i].offsetTop) {
      taregetSection = Allsections[i].getAttribute("id");
    }
  }
  for (let i = 0; i < AllLinks.length; i++) {
    if (AllLinks[i].getAttribute("href") == `#${taregetSection}`) {
      AllLinks[i].classList.add("active");
    } else {
      AllLinks[i].classList.remove("active");
    }
  }
}

if (localStorage.getItem("mode")){
if (localStorage.getItem("mode")=="dark"){
  document.querySelector("html").classList.add("dark")
}
else{
  document.querySelector("html").classList.remove("dark")
}
}
else{
  localStorage.setItem("mode","dark")
}

document.getElementById("theme-toggle-button").addEventListener("click",function(){

  document.querySelector("html").classList.toggle("dark")
  if(localStorage.getItem("mode")=="dark"){
    localStorage.setItem("mode","light")
  }
  else{
    localStorage.setItem("mode","dark")
  }
})


document.getElementById("settings-toggle").addEventListener("click",function(){
  document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
  document.getElementById("settings-toggle").classList.toggle("show")
})



document.addEventListener("DOMContentLoaded", function () {

  var AllFontsBtn = document.querySelectorAll(".myFonts button");
  var savedFont = localStorage.getItem("font");

 
  if (savedFont) {
    document.body.classList.remove(
      "font-cairo",
      "font-alexandria",
      "font-tajawal"
    );
    document.body.classList.add(`font-${savedFont}`);

    AllFontsBtn.forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-font") === savedFont
      );
    });
  }

  // تغيير الخط
  AllFontsBtn.forEach((btn) => {
    btn.addEventListener("click", function () {
      AllFontsBtn.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      document.body.classList.remove(
        "font-cairo",
        "font-alexandria",
        "font-tajawal"
      );

      var font = this.getAttribute("data-font");
      document.body.classList.add(`font-${font}`);
      localStorage.setItem("font", font);
    });
  });

});



var allfilterBtn = document.querySelectorAll("#portfolio-filters button");
var allCardsPort = document.querySelectorAll(".portfolio-item");

for (let i = 0; i < allfilterBtn.length; i++) {
  allfilterBtn[i].addEventListener("click", function () {

    var categ = this.getAttribute("data-filter");

    // Active Button
    for (let x = 0; x < allfilterBtn.length; x++) {
      allfilterBtn[x].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary"
      );
    }

    this.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary"
    );

   
    for (let j = 0; j < allCardsPort.length; j++) {
      allCardsPort[j].style.transition =
        "opacity 0.3s ease, transform 0.3s ease";
      allCardsPort[j].style.opacity = "0";
      allCardsPort[j].style.transform = "scale(0.6)";

      setTimeout(() => {
        allCardsPort[j].style.display = "none";
      }, 300);
    }

    
    setTimeout(() => {
      for (let j = 0; j < allCardsPort.length; j++) {
        if (
          categ === "all" ||
          allCardsPort[j].getAttribute("data-category") === categ
        ) {
          allCardsPort[j].style.display = "block";

          setTimeout(() => {
            allCardsPort[j].style.opacity = "1";
            allCardsPort[j].style.transform = "scale(1)";
          }, 100);
        }
      }
    }, 300);

  });
}

var widthCard=document.querySelector(".testimonial-card").offsetWidth
console.log(widthCard)
var index=0

document.getElementById("next-testimonial").addEventListener("click",function(){
  index++
  
if (index==4){
 index=0 
}
update()

 
})
function update(){
 document.getElementById("testimonials-carousel").style.transform=`translateX(${widthCard*index}px)`
}

document.getElementById("prev-testimonial").addEventListener("click",function(){
  index--
  
if (index<0){
 index=3
}
update()

 
})
var allIndecators=document.querySelectorAll(".carousel-indicator")
console.log(allIndecators)
for (let i = 0; i < allIndecators.length; i++) {
  allIndecators[i].addEventListener("click",function(){
    index=i
    update()
  })
  
}