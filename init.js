document.addEventListener("DOMContentLoaded", () => {
    // Kontaktformulär
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = form.querySelector("input").value;
            const response = document.getElementById("response");
            response.textContent = `Tack ${name}! Vi återkommer till dig snarast.`;
            response.style.color = "#c5a059";
            form.reset();
        });
    }

    // Scroll-animation för galleri och priskort
    const animatedElements = document.querySelectorAll(".gallery-item, .price-card, .testimonial-card");
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = "translateY(40px)";
        el.style.transition = "0.7s ease-out";
        observer.observe(el);
    });
});