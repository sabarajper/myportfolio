let PersonInfo = {
    name:"saba",
    cast:"rajper",
    age: 18,
    batch:4,
    rollNumber:413148,
  isRegular: true
};

console.log(PersonInfo.name); 
var typed = new Typed(".multiple-text", {
    strings: ["Web Developer", "Frontend Developer", "UI Designer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x'); 
    navbar.classList.toggle('active'); 
};