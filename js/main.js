/**
 * main.js - Lógica Global de Interatividade
 * Menu mobile, modal e eventos compartilhados
 */

// ============================================
// MODAL - Detalhes dos Serviços
// ============================================
const modalOverlay = document.getElementById("serviceModal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalImage = document.getElementById("modalImage");

/**
 * Abre o modal com os dados do serviço selecionado
 */
function openModal(serviceId) {
    const data = servicesData[serviceId];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalImage.style.backgroundImage = `url('${data.img}')`;

    const modalBtn = document.querySelector(".modal-btn");
    if (modalBtn) {
        if (Number(serviceId) === 1) {
            modalBtn.textContent = "Personalizar Online";
            modalBtn.href = "adesivos.html";
            modalBtn.onclick = closeModal; // close modal on click so transition is smooth if they return
        } else {
            modalBtn.textContent = "Solicitar Orçamento";
            modalBtn.href = "#contato";
            modalBtn.onclick = closeModal;
        }
    }

    modalOverlay.classList.add("active");
    document.body.classList.add("modal-open");

    // Foco no botão de fechar para acessibilidade
    document.querySelector(".modal-close").focus();
}

/**
 * Fecha o modal
 */
function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.classList.remove("modal-open");
}

/**
 * Fecha modal ao clicar fora do conteúdo
 */
if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
        if (e.target === modalOverlay) closeModal();
    });
}

/**
 * Fecha modal ao pressionar ESC
 */
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("active")) {
        closeModal();
    }
});

// ============================================
// MENU MOBILE - Toggle, Focus Trap, ESC
// ============================================
const menuToggle = document.querySelector(".header__menu-toggle");
const navOverlay = document.getElementById("navOverlay");
const overlayLinks = document.querySelectorAll(".header__nav-overlay-link, .header__nav-overlay-cta");

/**
 * Abre o menu mobile
 */
function openMenu() {
    navOverlay.classList.add("active");
    menuToggle.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu");
    navOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");

    // Focus no primeiro link
    setTimeout(() => {
        overlayLinks[0]?.focus();
    }, 300);
}

/**
 * Fecha o menu mobile
 */
function closeMenu() {
    navOverlay.classList.remove("active");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    navOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");

    // Retorna o foco ao botão
    menuToggle.focus();
}

/**
 * Toggle do menu
 */
if (menuToggle) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navOverlay.classList.contains("active");
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

/**
 * Fecha menu ao clicar em um link
 */
overlayLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

/**
 * Fecha menu ao clicar no overlay (fora da lista)
 */
if (navOverlay) {
    navOverlay.addEventListener("click", function (e) {
        if (e.target === navOverlay) {
            closeMenu();
        }
    });
}

/**
 * Fecha menu ao pressionar ESC
 */
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navOverlay && navOverlay.classList.contains("active")) {
        closeMenu();
    }
});

/**
 * Focus trap no overlay
 */
if (navOverlay) {
    navOverlay.addEventListener("keydown", function (e) {
        if (e.key !== "Tab") return;

        const focusableElements = Array.from(overlayLinks);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            // Shift + Tab: se estiver no primeiro, vai para o último
            if (document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            }
        } else {
            // Tab: se estiver no último, vai para o primeiro
            if (document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
}

// ============================================
// FORMULÁRIO DE CONTATO - Envio de E-mail via AJAX
// ============================================
const contactForm = document.getElementById("contactForm");
const statusPopup = document.getElementById("statusPopup");
const statusPopupIcon = document.getElementById("statusPopupIcon");
const statusPopupTitle = document.getElementById("statusPopupTitle");
const statusPopupDesc = document.getElementById("statusPopupDesc");
const statusPopupBtn = document.getElementById("statusPopupBtn");

/**
 * Mostra o popup com mensagem de status
 */
function showStatusPopup(success, title, message) {
    statusPopupIcon.textContent = success ? "✅" : "❌";
    statusPopupTitle.textContent = title;
    statusPopupDesc.textContent = message;
    statusPopup.classList.add("active");
}

/**
 * Fecha o popup de status
 */
if (statusPopupBtn) {
    statusPopupBtn.addEventListener("click", function () {
        statusPopup.classList.remove("active");
    });
}

if (statusPopup) {
    statusPopup.addEventListener("click", function (e) {
        if (e.target === statusPopup) {
            statusPopup.classList.remove("active");
        }
    });
}

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector(".form-submit");
        const originalText = submitBtn.textContent;
        
        // Estado de "Enviando"
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando...";

        // Atualizar o assunto do e-mail dinamicamente antes de gerar o FormData
        const nameVal = document.getElementById("nome")?.value.trim() || "";
        const phoneVal = document.getElementById("telefone")?.value.trim() || "";
        const emailSubject = document.getElementById("emailSubject");
        if (emailSubject) {
            emailSubject.value = `Pedido Site - ${nameVal} (${phoneVal})`;
        }

        const formData = new FormData(contactForm);
        
        // Transforma FormData em um objeto para enviar como JSON
        const object = {};
        formData.forEach((value, key) => object[key] = value);
        const json = JSON.stringify(object);

        fetch("https://formsubmit.co/ajax/0eef4449411a3295fdf05739b1778e64", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: json
        })
        .then(response => response.json())
        .then(data => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;

            if (data.success === "true" || data.success === true) {
                // Sucesso
                showStatusPopup(
                    true, 
                    "Mensagem Enviada!", 
                    "Sua solicitação de orçamento foi enviada com sucesso! Entraremos em contato o mais rápido possível."
                );
                contactForm.reset();
            } else {
                // Erro do servidor
                showStatusPopup(
                    false, 
                    "Ops, algo deu errado!", 
                    "Não conseguimos enviar a mensagem. Por favor, tente novamente ou entre em contato pelo WhatsApp."
                );
            }
        })
        .catch(error => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            
            // Erro de rede/conexão
            showStatusPopup(
                false, 
                "Falha na Conexão!", 
                "Houve um problema de rede ao tentar enviar os dados. Verifique seu sinal e tente de novo."
            );
        });
    });
}


