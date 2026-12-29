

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
            <a href="about.html" ><img class="menuoption" src="images/mnu-About.jpeg"></a>
            <div class="dropdown">
                <a class="dropbtn" href="about.html" ><img class="menuoption" src="images/mnu-About.jpeg"></a>
                <div class="dropdown-content" style="left:0;">
                    <a href="#">Link 1</a>
                    <a href="#">Link 2</a>
                    <a href="#">Link 3</a>
                </div>
            </div>
        </div>
        <hr>
    </div>`;