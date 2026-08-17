/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});


/* Close menu after clicking link */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });
});


/* =========================================
   PRODUCT FILTER
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("productSearch");
const noProducts = document.getElementById("noProducts");

let selectedCategory = "all";


filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        filterProducts();

    });

});


/* =========================================
   PRODUCT SEARCH
========================================= */

searchInput.addEventListener("input", () => {
    filterProducts();
});


function filterProducts() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    let visibleProducts = 0;

    productCards.forEach((card) => {

        const category =
            card.dataset.category.toLowerCase();

        const productText =
            card.innerText.toLowerCase();

        const categoryMatch =
            selectedCategory === "all" ||
            category === selectedCategory;

        const searchMatch =
            productText.includes(searchValue);

        if (categoryMatch && searchMatch) {

            card.style.display = "";

            visibleProducts++;

        } else {

            card.style.display = "none";

        }

    });


    if (visibleProducts === 0) {
        noProducts.style.display = "block";
    } else {
        noProducts.style.display = "none";
    }

}


/* =========================================
   WHATSAPP PRODUCT ENQUIRY
========================================= */

const enquiryButtons =
    document.querySelectorAll(".enquiry-btn");

const whatsappNumber = "919205448629";


enquiryButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const product =
            button.dataset.product;

        const message =
            `Hello Abhiyaan Sanitary and Plumber Service,

I am interested in *${product}*.

Please share the price, available options and details.

Thank you.`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(
            whatsappURL,
            "_blank"
        );

    });

});


/* =========================================
   CONTACT FORM → WHATSAPP
========================================= */

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const product =
        document.getElementById("product").value;

    const message =
        document.getElementById("message").value.trim();


    if (!name || !phone || !product || !message) {

        alert("Please fill all fields.");

        return;

    }


    const whatsappMessage =
        `Hello Abhiyaan Sanitary and Plumber Service,

*Customer Name:* ${name}

*Mobile Number:* ${phone}

*Product Required:* ${product}

*Requirement:*
${message}

Please share price and availability.

Thank you.`;


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


    window.open(
        whatsappURL,
        "_blank"
    );


    contactForm.reset();

});


/* =========================================
   CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    const scrollPosition =
        window.scrollY + 120;

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;

        const sectionId =
            section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navLinks.forEach((link) => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    `#${sectionId}`
                ) {
                    link.classList.add("active");
                }

            });

        }

    });

});