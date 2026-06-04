document.addEventListener("DOMContentLoaded", () => {
    console.log("JavaScript laddas och körs korrekt!");

    // 1. HANTERING AV KONTAKTFORMULÄR
    const form = document.getElementById("contactForm");
    const responseMessage = document.getElementById("response");

    if (form && responseMessage) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // Förhindrar att sidan laddas om

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;

            // Dynamisk respons på skärmen
            responseMessage.style.color = "#c5a059"; // Guldfärg från CSS-variabeln
            responseMessage.innerHTML = `Tack, ${name}! Ditt meddelande har skickats. Vi kontaktar dig på ${email} inom kort.`;
            
            form.reset(); // Tömmer formuläret
        });
    }

    // 2. SCROLL-ANIMATIONER (Intersection Observer)
    // Sök efter priskort och galleribilder som ska tonas in
    const animatedElements = document.querySelectorAll(".price-card, .gallery-item, .vision-item");

    if (animatedElements.length > 0) {
        
        animatedElements.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(40px)";
            el.style.transition = "all 0.6s cubic-bezier(0.25, 1, 0.5, 1)";
        });

        const observerOptions = {
            root: null, // Använder webbläsarfönstret som bas
            threshold: 0.15, // Triggar när 15% av elementet syns
            rootMargin: "0px"
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Tona in elementet när användaren scrollar till det
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    observer.unobserve(entry.target); // Sluta lyssna när animationen är klar
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
});