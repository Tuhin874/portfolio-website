// MIX IT UP PROJECTS SECTION START

// 


// MIX IT UP PROJECTS SECTION END

// MENU ICON JS START

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');


// 
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');


        if(top >= offset && top < offset + height ) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            })
        }
    })
}





menuIcon.onclick = () => {
    // menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
    if (navbar.classList.contains('active')){
        menuIcon.innerHTML = '&times';
    } else {
        menuIcon.innerHTML = '☰';
    }
}

navbar.ondblclick = () => {
    // menuIcon.classList.remove('bx-x');
    navbar.classList.toggle('active');
    menuIcon.innerHTML = '☰';
}

// MENU ICON JS END