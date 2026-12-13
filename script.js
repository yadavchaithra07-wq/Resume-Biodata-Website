// JavaScript: Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// jQuery: Add a small animation to content cards
$(document).ready(function () {

    $(".content-card").hide().fadeIn(800);

    $(".home-card").hide().fadeIn(1000);

    // Highlight navigation links on hover
    $("nav a").hover(
        function () {
            $(this).css("transition", "0.3s");
        },
        function () {
            $(this).css("transition", "0.3s");
        }
    );

});