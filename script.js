document.addEventListener("DOMContentLoaded", () => {
    
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".bottom-navbar .nav-item");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 200)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("href") === `#${currentSectionId}`) {
                item.classList.add("active");
            }
        });
    });

    const revealElements = document.querySelectorAll(".reveal");

    const triggerReveal = () => {
        const viewTrigger = window.innerHeight * 0.85;

        revealElements.forEach(element => {
            const currentTop = element.getBoundingClientRect().top;

            if (currentTop < viewTrigger) {
                element.classList.add("active");
            } else {
                element.classList.remove("active"); 
            }
        });
    };

    window.addEventListener("scroll", triggerReveal);
    triggerReveal(); 
});