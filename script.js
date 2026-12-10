
document.addEventListener("DOMContentLoaded", () => {
    console.log("🌸 Mizuki Avisos carregado!");

    const aviso = document.querySelector(".aviso-principal");

    if (aviso) {
        aviso.style.opacity = "0";

        setTimeout(() => {
            aviso.style.transition = "opacity 0.8s ease";
            aviso.style.opacity = "1";
        }, 100);
    }
});
