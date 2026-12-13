const navigation = document.querySelector("[data-site-navigation]");
const footer = document.querySelector("[data-site-footer]");

navigation.innerHTML = `
    <a class="brand" href="index.html#inicio">
        <b>d1or</b>
        development
    </a>
    <details class="nav-menu">
        <summary aria-label="Abrir o cerrar menú de navegación">
            <span></span><span></span><span></span>
        </summary>
        <div class="nav-links">
            <a href="servicios-precios.html#servicios">Servicios</a>
            <a href="servicios-precios.html#precios">Precios</a>
            <a href="faq-conectores.html#faq">FAQ</a>
            <a href="faq-conectores.html#conectores">Conectores</a>
            <a href="index.html#contacto">Contacto</a>
        </div>
    </details>
`;

footer.innerHTML = `
    <p class="eyebrow">Contacto / 06</p>
    <h2>¿Tu negocio está listo para verse <em>en serio?</em></h2>
    <a class="button" href="https://instagram.com/10120.77" target="_blank" rel="noopener">
        Escríbeme por Instagram <span>↗</span>
    </a>
    <span class="disclaimer">¿Prefieres WhatsApp? Coméntamelo por el inbox de Instagram y coordinamos por ahí.</span>
    <span class="disclaimer"><strong>@10120.77</strong> es la única persona autorizada para la venta de los servicios de d1or.</span>
    <div class="contact-bottom">
        <span>© 2026 d1or development</span>
        <a class="contact-link" href="https://instagram.com/10120.77" target="_blank" rel="noopener">Instagram / @10120.77</a>
    </div>
`;

const parallaxScene = document.createElement("div");
parallaxScene.className = "parallax-scene";
parallaxScene.setAttribute("aria-hidden", "true");

const parallaxGlows = ["warm", "cool"].map((tone) => {
    const glow = document.createElement("span");
    glow.className = `parallax-glow parallax-glow--${tone}`;
    parallaxScene.append(glow);
    return glow;
});

document.body.prepend(parallaxScene);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let updatePending = false;

    const updateParallax = () => {
        const mobile = window.matchMedia("(max-width: 720px)").matches;
        const scrollY = Math.max(0, window.scrollY);
        const speed = mobile ? 0.035 : 0.075;

        parallaxGlows[0].style.transform = `translate3d(0, ${Math.max(-90, -scrollY * speed)}px, 0)`;
        parallaxGlows[1].style.transform = `translate3d(0, ${Math.min(54, scrollY * speed * 0.45)}px, 0)`;
        updatePending = false;
    };

    const scheduleParallaxUpdate = () => {
        if (!updatePending) {
            window.requestAnimationFrame(updateParallax);
            updatePending = true;
        }
    };

    window.addEventListener("scroll", scheduleParallaxUpdate, { passive: true });
    window.addEventListener("resize", scheduleParallaxUpdate, { passive: true });

    updateParallax();
}
