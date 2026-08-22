/* =========================
   PORTFOLIO JAVASCRIPT
========================= */


/* =========================
   CONTACT FORM
========================= */

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;


        /*
           Replace this with your complete email address.
           Example:
           ayushray853202@gmail.com
        */

        const myEmail = "YOUR-EMAIL@gmail.com";


        const mailBody =
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message;


        const mailto =
            "mailto:" + myEmail +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(mailBody);


        window.location.href = mailto;

    });

}


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);


sections.forEach(function (section) {

    section.classList.add("hidden");

    observer.observe(section);

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


/* =========================
   SCROLL TO TOP BUTTON
========================= */

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);


window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        topButton.classList.add("visible");

    } else {

        topButton.classList.remove("visible");

    }

});


topButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   CURRENT YEAR
========================= */

const year = document.querySelector("footer p");

if (year) {

    year.innerHTML =
        "© " +
        new Date().getFullYear() +
        " Ayush Kumar | Cybersecurity Portfolio";

}