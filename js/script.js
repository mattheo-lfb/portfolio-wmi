const boutons = document.querySelectorAll(".bouton");

// Boucle : on ajoute la même animation à chaque bouton
for (let i = 0; i < boutons.length; i++) {
    const bouton = boutons[i];

    // Nécessaire pour que le bouton puisse grossir
    bouton.style.display = "inline-block";
    bouton.style.transition = "transform 0.2s";

    // La souris arrive : le bouton grossit
    bouton.addEventListener("mouseenter", function () {
        bouton.style.transform = "scale(1.1)";
    });

    // La souris part --> le bouton redevient normal
    bouton.addEventListener("mouseleave", function () {
        bouton.style.transform = "scale(1)";
    });
}