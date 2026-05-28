// ================= SERVICES FILTER =================

const tabButtons = document.querySelectorAll(".tab-btn");

const serviceCards = document.querySelectorAll(".service-card");

tabButtons.forEach(function(button){

    button.addEventListener("click", function(){

        // Remove active class
        tabButtons.forEach(function(btn){

            btn.classList.remove("active");

        });

        // Add active class
        button.classList.add("active");

        // Get category
        const category = button.getAttribute("data-category");

        // Filter cards
        serviceCards.forEach(function(card){

            if(category === "all"){

                card.style.display = "block";

            }

            else if(card.classList.contains(category)){

                card.style.display = "block";

            }

            else{

                card.style.display = "none";

            }

        });

    });

});

// ================= NAVBAR SHADOW EFFECT =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function(){

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.12)";

    }

    else{

        navbar.style.boxShadow =
        "0 2px 10px rgba(0,0,0,0.05)";

    }

});