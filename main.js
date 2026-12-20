let DKMODE = document.getElementById("DarkModeButton");
let DKMODEON = false;

let allText = document.querySelectorAll("p");
let allBigText = document.querySelectorAll("h1");
let allBigText2 = document.querySelectorAll("h2");

let titlePage = document.getElementById("Title");

let footerText = document.getElementById("TextSousAcceuil");
let explicationBox = document.getElementById("Explication");
let navigationBox = document.getElementById("Navigation");

let bugText = document.getElementById("TextBug");
let mantisText = document.getElementById("TextMantis");

let webSite = document.querySelectorAll("body");



DKMODE.addEventListener("click", function () {
  if (DKMODEON == false) {
    DKMODE.querySelector("img").src = "Photo/DarkModeActive.png";
    DKMODEON = true;
    DKMODE.classList.toggle("dark");

    titlePage?.classList.toggle("dark");

    bugText?.classList.toggle("dark");
    mantisText?.classList.toggle("dark");

    explicationBox?.classList.toggle("dark");
    navigationBox?.classList.toggle("dark");

    webSite.forEach(function (TheWebSite) {
      TheWebSite.classList.toggle("dark");
    });

    allText.forEach(function (paragraph) {
      paragraph.classList.toggle("dark");
    });

    allBigText.forEach(function (paragraph) {
      paragraph.classList.toggle("dark");
    });

    allBigText2.forEach(function (paragraph) {
      paragraph.classList.toggle("dark");
    });
  } else {
    DKMODE.querySelector("img").src = "Photo/DarkMode.png";
    DKMODEON = false;
    DKMODE.classList.toggle("dark");

    titlePage?.classList.toggle("dark");

    explicationBox?.classList.toggle("dark");
    navigationBox?.classList.toggle("dark");
    bugText?.classList.toggle("dark");
    mantisText?.classList.toggle("dark");

    webSite.forEach(function (TheWebSite) {
      TheWebSite.classList.toggle("dark");
    });

    allText.forEach(function (paragraph) {
      paragraph.classList.toggle("dark");
    });

    allBigText.forEach(function (paragraph) {
      paragraph.classList.toggle("dark");
    });

    allBigText2.forEach(function (paragraph) {
      paragraph.classList.toggle("dark");
    });
  }
});
