

    var itemList = document.getElementsByTagName("LI");
    for (var i = 0; i < itemList.length; i++) {
        if (itemList[i].className && itemList[i].className !== "subject") {
            var span = document.createElement("SPAN");
            var txt = document.createTextNode("\u2713");
            span.className = "complete";
            span.appendChild(txt);
            itemList[i].appendChild(span);
        }

        var span = document.createElement("SPAN");
        var txt = document.createTextNode("\u00D7");
        span.className = "remove";
        span.appendChild(txt);
        itemList[i].appendChild(span);
    }

    var remove = document.getElementsByClassName("remove");
    for (i = 0; i < remove.length; i++) {
        remove[i].onclick = function () {
            var div = this.parentElement;
            div.style.display = "none";
        }
    }


// Get the elements with class="column"
var elements = document.getElementsByClassName("column");

// Declare a loop variable
var i;

// Full-width images
function one() {
    for (i = 0; i < elements.length; i++) {
    elements[i].style.msFlex = "100%";  // IE10
    elements[i].style.flex = "100%";
  }
}

// Two images side by side
function two() {
  for (i = 0; i < elements.length; i++) {
    elements[i].style.msFlex = "50%";  // IE10
    elements[i].style.flex = "50%";
  }
}

// Four images side by side
function four() {
  for (i = 0; i < elements.length; i++) {
    elements[i].style.msFlex = "25%";  // IE10
    elements[i].style.flex = "25%";
  }
}

// Add active class to the current button (highlight it)
var header = document.getElementById("gridHeader");
var btns = header.getElementsByClassName("gridBtn");
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function() {
    var current = document.getElementsByClassName("gridActive");
    current[0].className = current[0].className.replace(" gridActive", "");
    this.className += " gridActive";
  });
}

// Slideshow JS
let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  if (slides.length > 0) {
    let dots = document.getElementsByClassName("demo");
    let captionText = document.getElementById("caption");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
    captionText.innerHTML = dots[slideIndex-1].alt;
  }
}

document.getElementById("header").innerHTML =
    `    <div>
        <div class="imgbox">
            <a href="index.html"><img class="center-fit" src="images/header.jpg"></a>
        </div>
        <hr>

        <div class="menu">
            <button onClick="window.location.reload();">Refresh Page</button>
            <a href="index.html" ><img class="menuoption" src="images/mnu-home.jpeg"></a>
            <a href="JokePad.html" ><img class="menuoption" src="images/mnu-JokePad.jpeg"></a>
            <a href="comics.html" ><img class="menuoption" src="images/mnu-comics.jpeg"></a>
            <a href="https://billisgrian.etsy.com" target="_blank"><img class="menuoption" src="images/mnu-postcards.jpeg"></a>
            <a href="#about" ><img class="menuoption" src="images/mnu-About.jpeg"></a>
        </div>
        <hr>
    </div>`;