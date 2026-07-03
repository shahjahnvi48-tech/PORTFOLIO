// ===============================
// Smooth Scroll for Navigation
// ===============================

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ===============================
// Typing Effect
// ===============================

const textArray = [
    "Front-End Developer",
    "Web Developer",
    "B.Tech CSE Student",
    "JavaScript Learner"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.querySelector(".hero-left h3");

function typeText() {

    if(charIndex < textArray[textIndex].length){

        typingElement.textContent += textArray[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText,100);

    }

    else{

        setTimeout(eraseText,1500);

    }

}

function eraseText(){

    if(charIndex>0){

        typingElement.textContent =
        textArray[textIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseText,50);

    }

    else{

        textIndex++;

        if(textIndex>=textArray.length){

            textIndex=0;

        }

        setTimeout(typeText,300);

    }

}

window.onload=()=>{

    typingElement.textContent="";

    typeText();

};

// ===============================
// Active Navbar Link
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});

// ===============================
// Scroll To Top Button
// ===============================

const topButton=document.createElement("button");

topButton.innerHTML="⬆";

topButton.id="topBtn";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.right="25px";
topButton.style.bottom="25px";
topButton.style.padding="15px";
topButton.style.border="none";
topButton.style.borderRadius="50%";
topButton.style.background="#00d4ff";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.fontSize="20px";
topButton.style.fontWeight="bold";
topButton.style.boxShadow="0 5px 15px rgba(0,0,0,.4)";
topButton.style.zIndex="999";

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ===============================
// Contact Form
// ===============================

const form=document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();

});

// ===============================
// Fade In Animation
// ===============================

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll("section").forEach(section=>{

    section.style.opacity="0";

    section.style.transform="translateY(50px)";

    section.style.transition="all .8s ease";

    observer.observe(section);

});