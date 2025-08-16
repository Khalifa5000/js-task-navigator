

let sideNav = document.getElementById("mySidenav");
let openButton = document.getElementById("openNav");
let closeButton = document.getElementById("closeButton");

openButton.onclick = function openNav() {
  sideNav.style.top = "30%";
  sideNav.style.left = "10%";
}
 
closeButton.onclick = function closeNav() {
  document.getElementById("mySidenav").style.top = "-100%";
} 