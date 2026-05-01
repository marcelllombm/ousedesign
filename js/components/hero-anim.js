/**
 * hero-anim.js - Animações e Lógica do Hero
 * Dados dos serviços, posicionamento dos cards e scroll progress
 */

/**
 * Dados dos Serviços
 * cada item contém título, descrição e URL da imagem
 */
const servicesData = [
    {
        title: "Topo de Bolo",
        desc: "Produzimos topos de bolo personalizados com corte a laser preciso. Detalhes impecáveis para deixar a comemoração com a cara do cliente.",
        img: "https://via.placeholder.com/600x800/0A193F/ffffff?text=Foto+Topo+de+Bolo",
    },
    {
        title: "Adesivos Personalizados",
        desc: "Adesivos com recorte eletrônico e alta fixação. Trabalhamos com vinil de alta qualidade, ideal para embalagens, vitrines ou brindes.",
        img: "https://via.placeholder.com/600x800/7B1FA2/ffffff?text=Foto+Adesivos",
    },
    {
        title: "Fachadas Comerciais",
        desc: "Especialistas em fachadas de ACM e lona. Trazemos impacto visual e durabilidade para a frente do seu negócio, chamando a atenção de quem passa.",
        img: "https://via.placeholder.com/600x800/F5A623/ffffff?text=Foto+Fachada",
    },
    {
        title: "Plotagem de Veículos",
        desc: "Transforme sua frota em um outdoor ambulante. Realizamos envelopamento parcial ou total com materiais resistentes à ação do sol e chuva.",
        img: "https://via.placeholder.com/600x800/4A90E2/ffffff?text=Foto+Plotagem",
    },
    {
        title: "Cartões de Visita",
        desc: "A primeira impressão é a que fica. Impressão de alta resolução com opções de acabamento premium, como verniz localizado e laminação fosca.",
        img: "https://via.placeholder.com/600x800/0A193F/ffffff?text=Foto+Cartoes",
    },
    {
        title: "Panfletos",
        desc: "Material impresso de rápida circulação com cores vibrantes. Essencial para ações de marketing local e divulgação de promoções imperdíveis.",
        img: "https://via.placeholder.com/600x800/7B1FA2/ffffff?text=Foto+Panfletos",
    },
    {
        title: "Agendas e Kits",
        desc: "Agendas personalizadas corporativas. Ótima opção para fidelizar clientes no fim do ano ou padronizar o material da sua equipe de vendas.",
        img: "https://via.placeholder.com/600x800/F5A623/ffffff?text=Foto+Agendas",
    },
    {
        title: "Banners",
        desc: "Lonas de alta resistência e impressão digital sem limites de tamanho. Perfeito para sinalização interna, festas e feiras de negócios.",
        img: "https://via.placeholder.com/600x800/4A90E2/ffffff?text=Foto+Banners",
    },
];

/**
 * Configura eventos de clique nos cards
 */
function setupCardListeners() {
    document.querySelectorAll(".service-card").forEach((card) => {
        // Clique do mouse
        card.addEventListener("click", function () {
            const id = this.getAttribute("data-id");
            openModal(id);
        });

        // Teclado (Enter ou Espaço)
        card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const id = this.getAttribute("data-id");
                openModal(id);
            }
        });
    });
}

/**
 * Configura as posições iniciais e finais dos cards
 * Baseado no scroll para criar efeito circular
 */
const setupCards = () => {
    const cards = document.querySelectorAll(".service-card");
    const isDesktop = window.innerWidth >= 1024;
    const isTablet = window.innerWidth >= 768;

    // Ajuste do raio baseado no breakpoint
    let radius;
    if (isDesktop) {
        radius = 320;
    } else if (isTablet) {
        radius = 150;
    } else {
        radius = 100;
    }

    cards.forEach((card, i) => {
        const total = cards.length;
        const angleDeg = i * (360 / total) - 90;
        const angleRad = angleDeg * (Math.PI / 180);

        // Posição final (círculo completo)
        const endX = Math.cos(angleRad) * radius;
        const endY = Math.sin(angleRad) * radius;
        const endRot = angleDeg + 90;

        card.style.setProperty("--end-x", `${endX}px`);
        card.style.setProperty("--end-y", `${endY}px`);
        card.style.setProperty("--end-rot", `${endRot}deg`);
        card.style.setProperty("--end-op", `1`);

        // Posição inicial (agrupados no centro)
        if (i < 4) {
            const startXOffset = isDesktop ? 90 : isTablet ? 60 : 40;
            const rotationOffset = isDesktop ? 18 : isTablet ? 16 : 15;

            card.style.setProperty("--start-x", `${(i - 1.5) * startXOffset}px`);
            card.style.setProperty("--start-y", `0px`);
            card.style.setProperty("--start-rot", `${(i - 1.5) * rotationOffset}deg`);
            card.style.setProperty("--start-op", `1`);
            card.style.setProperty("--z-index", 10 - i);
        } else {
            card.style.setProperty("--start-x", `0px`);
            card.style.setProperty("--start-y", `0px`);
            card.style.setProperty("--start-rot", `0deg`);
            card.style.setProperty("--start-op", `0`);
            card.style.setProperty("--z-index", 1);
        }
    });
};

/**
 * Calcula o progresso do scroll e atualiza CSS custom property
 */
const onScroll = () => {
    const trigger = document.getElementById("trigger");
    const rect = trigger.getBoundingClientRect();
    const totalScrollable = trigger.offsetHeight - window.innerHeight;
    let progress = -rect.top / totalScrollable;
    progress = Math.max(0, Math.min(1, progress));
    document.documentElement.style.setProperty("--scroll-progress", progress);
};

// ============================================
// Inicialização do Hero
// ============================================
document.addEventListener("DOMContentLoaded", function () {
    setupCardListeners();
    setupCards();
    window.addEventListener("resize", setupCards);
    window.addEventListener("scroll", onScroll, { passive: true });
});
