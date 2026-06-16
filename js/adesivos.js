/**
 * js/adesivos.js - Lógica Interactiva da Página de Adesivos & Lacres
 * Controla a calculadora de preços, mockups visuais, formulário de dados, tipo de material e integração com WhatsApp
 */

// ============================================
// BANCO DE DADOS E CONFIGURAÇÕES DE PREÇOS
// ============================================

const CONFIG_DATA = {
    vinil: {
        name: "Adesivo Vinil Personalizado",
        sizes: ["3x3", "4x4", "5x5", "6x6", "7x7", "8x8", "9x9", "10x10"],
        finishes: [
            { id: "redondo", name: "Redondo", icon: "⭕", desc: "Corte circular perfeito, ideal para logotipos redondos." },
            { id: "quadrado", name: "Quadrado", icon: "⬜", desc: "Corte reto com cantos levemente arredondados." },
            { id: "especial", name: "Corte Especial", icon: "⭐", desc: "Recorte personalizado ondulado, seguindo o contorno da arte." }
        ],
        prices: {
            "3x3": { 100: 35.00, 300: 65.00, 500: 85.00, 1000: 130.00 },
            "4x4": { 100: 45.00, 300: 85.00, 500: 115.00, 1000: 180.00 },
            "5x5": { 100: 55.00, 300: 105.00, 500: 145.00, 1000: 230.00 },
            "6x6": { 100: 65.00, 300: 130.00, 500: 180.00, 1000: 290.00 },
            "7x7": { 100: 80.00, 300: 160.00, 500: 225.00, 1000: 365.00 },
            "8x8": { 100: 95.00, 300: 195.00, 500: 275.00, 1000: 450.00 },
            "9x9": { 100: 110.00, 300: 230.00, 500: 325.00, 1000: 540.00 },
            "10x10": { 100: 130.00, 300: 270.00, 500: 385.00, 1000: 640.00 }
        },
        multiplier: {
            redondo: 1.0,
            quadrado: 1.0,
            especial: 1.15 // 15% extra pelo corte especial
        }
    },
    lacre: {
        name: "Lacre Adesivo de Segurança",
        sizes: ["3x6", "4x9", "4x10", "4x12", "4x14", "4x15"],
        finishes: [
            { id: "formato1", name: "Formato 1", icon: `<svg viewBox="0 0 24 24" style="width: 28px; height: 28px; fill: #f25a24; stroke: #48168f; stroke-width: 1.5; display: inline-block; vertical-align: middle;"><path d="M 8 9 A 4 4 0 1 1 16 9 C 14.8 9.5, 14.8 14.5, 16 15 A 4 4 0 1 1 8 15 C 9.2 14.5, 9.2 9.5, 8 9 Z"/></svg>`, desc: "Acabamento especial em adesivo vinil" },
            { id: "formato2", name: "Formato 2", icon: `<svg viewBox="0 0 24 24" style="width: 28px; height: 28px; fill: #f25a24; stroke: #48168f; stroke-width: 1.5; display: inline-block; vertical-align: middle;"><rect x="8" y="3" width="8" height="18" rx="2"/></svg>`, desc: "Retangular reto clássico, ideal para sacolas e caixas." }
        ],
        prices: {
            "3x6": { 100: 45.00, 300: 85.00, 500: 120.00, 1000: 190.00 },
            "4x9": { 100: 60.00, 300: 120.00, 500: 170.00, 1000: 280.00 },
            "4x10": { 100: 65.00, 300: 130.00, 500: 180.00, 1000: 300.00 },
            "4x12": { 100: 75.00, 300: 150.00, 500: 210.00, 1000: 350.00 },
            "4x14": { 100: 85.00, 300: 170.00, 500: 240.00, 1000: 400.00 },
            "4x15": { 100: 90.00, 300: 180.00, 500: 255.00, 1000: 425.00 }
        },
        multiplier: {
            formato1: 1.10, // 10% extra pelo corte de lacre de segurança
            formato2: 1.0
        }
    },
    saborValidade: {
        name: "Adesivos de Sabor/Validade",
        sizes: ["4x5 a", "3x4 a", "4x5 b", "3x4 b"],
        finishes: [
            { id: "modelo1", name: "Modelo 1", icon: "🏷️", desc: "Cabeçalho circular ondulado e corpo retangular com campos." },
            { id: "modelo2", name: "Modelo 2", icon: "✨", desc: "Cabeçalho circular liso e corpo retangular com campos." },
            { id: "modelo3", name: "Modelo 3", icon: "🌸", desc: "Formato retangular com bordas externas onduladas." },
            { id: "modelo4", name: "Modelo 4", icon: "⬜", desc: "Retângulo arredondado padrão com campos internos." }
        ],
        prices: {
            "4x5 a": { 100: 55.00, 300: 100.00, 500: 135.00, 1000: 210.00 },
            "3x4 a": { 100: 45.00, 300: 80.00, 500: 110.00, 1000: 170.00 },
            "4x5 b": { 100: 55.00, 300: 100.00, 500: 135.00, 1000: 210.00 },
            "3x4 b": { 100: 45.00, 300: 80.00, 500: 110.00, 1000: 170.00 }
        },
        multiplier: {
            modelo1: 1.0,
            modelo2: 1.0,
            modelo3: 1.0,
            modelo4: 1.0
        }
    },
    marmitas: {
        name: "Adesivos para Marmitas",
        sizes: ["12x8", "10x6", "10x7", "7x5", "8x6"],
        finishes: [
            { id: "padrao", name: "Retangular", icon: "🍱", desc: "Corte retangular com cantos arredondados ideal para tampas." }
        ],
        prices: {
            "12x8": { 100: 130.00, 300: 270.00, 500: 385.00, 1000: 640.00 },
            "10x6": { 100: 95.00, 300: 195.00, 500: 275.00, 1000: 450.00 },
            "10x7": { 100: 105.00, 300: 215.00, 500: 305.00, 1000: 500.00 },
            "7x5": { 100: 65.00, 300: 130.00, 500: 180.00, 1000: 290.00 },
            "8x6": { 100: 80.00, 300: 160.00, 500: 225.00, 1000: 365.00 }
        },
        multiplier: {
            padrao: 1.0
        }
    }
};

// ============================================
// ESTADO DO CONFIGURADOR (State)
// ============================================

const state = {
    category: "vinil", // "vinil" ou "lacre"
    size: "5x5",
    finish: "redondo",
    qty: 500,
    material: "brilho" // "brilho", "fosco", "transparente"
};

// ============================================
// ELEMENTOS DO DOM
// ============================================

const DOM = {
    categoryTabs: document.querySelectorAll(".category-tab"),
    sizesGrid: document.getElementById("sizesGrid"),
    finishesGrid: document.getElementById("finishesGrid"),
    quantitiesGrid: document.getElementById("quantitiesGrid"),
    
    // Preview
    mockupCanvas: document.getElementById("mockupCanvas"),
    stickerElement: document.getElementById("stickerElement"),
    stickerLogoText: document.getElementById("stickerLogoText"),
    stickerTypeText: document.getElementById("stickerTypeText"),
    stickerDetailText: document.getElementById("stickerDetailText"),
    stickerBadge: document.getElementById("stickerBadge"),
    stickerLacreDouble: document.getElementById("stickerLacreDouble"),
    stickerSaborValidade: document.getElementById("stickerSaborValidade"),
    stickerMarmitas: document.getElementById("stickerMarmitas"),
    lacreX: document.getElementById("lacreX"),
    saborValidadeWhiteBg: document.getElementById("saborValidadeWhiteBg"),
    saborValidadeDotted: document.getElementById("saborValidadeDotted"),
    sizeIndicatorH: document.getElementById("sizeIndicatorH"),
    sizeIndicatorV: document.getElementById("sizeIndicatorV"),
    materialBtns: document.querySelectorAll(".mockup-btn"),
    
    // SVG de Fundo Dinâmico
    stickerSvgPath: document.getElementById("stickerSvgPath"),
    stickerSvgDottedCircle: document.getElementById("stickerSvgDottedCircle"),
    stickerSvgDottedRect: document.getElementById("stickerSvgDottedRect"),
    
    // Resumo
    summaryProduct: document.getElementById("summaryProduct"),
    summaryShape: document.getElementById("summaryShape"),
    summaryMaterial: document.getElementById("summaryMaterial"),
    summarySize: document.getElementById("summarySize"),
    summaryQty: document.getElementById("summaryQty"),
    
    // Preços
    priceTotal: document.getElementById("priceTotal"),
    priceUnit: document.getElementById("priceUnit"),
    
    // Novos Campos: Seus Dados e Arte
    userName: document.getElementById("userName"),
    userPhone: document.getElementById("userPhone"),
    artFile: document.getElementById("artFile"),
    artFileNameDisplay: document.getElementById("artFileNameDisplay"),
    artFileContainer: document.getElementById("artFileContainer"),
    artLink: document.getElementById("artLink"),
    artLinkContainer: document.getElementById("artLinkContainer"),
    
    // Form e inputs ocultos para FormSubmit
    adesivosForm: document.getElementById("adesivosForm"),
    hiddenCategory: document.getElementById("hiddenCategory"),
    hiddenMaterial: document.getElementById("hiddenMaterial"),
    hiddenPrice: document.getElementById("hiddenPrice"),
    
    // Botão WhatsApp
    btnWhatsapp: document.getElementById("btnWhatsapp")
};

// ============================================
// INICIALIZAÇÃO E EVENTOS
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // 1. Configurar abas de categoria
    DOM.categoryTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const category = tab.getAttribute("data-category");
            if (state.category !== category) {
                changeCategory(category);
            }
        });
    });

    // 2. Configurar botões de tipo de material
    DOM.materialBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const material = btn.getAttribute("data-material");
            changeMaterial(material);
        });
    });

    // 3. Configurar Toggle para Envio da Arte
    const artSourceRadios = document.querySelectorAll('input[name="artSource"]');
    artSourceRadios.forEach(radio => {
        radio.addEventListener("change", (e) => {
            if (e.target.value === "file") {
                DOM.artFileContainer.style.display = "block";
                DOM.artLinkContainer.style.display = "none";
            } else {
                DOM.artFileContainer.style.display = "none";
                DOM.artLinkContainer.style.display = "block";
            }
            render();
        });
    });

    // 4. Configurar Exibição do Arquivo Selecionado
    DOM.artFile.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            DOM.artFileNameDisplay.textContent = `✅ Selecionado: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
            DOM.artFileNameDisplay.classList.add("active");
        } else {
            DOM.artFileNameDisplay.textContent = "Nenhum arquivo selecionado";
            DOM.artFileNameDisplay.classList.remove("active");
        }
        render();
    });

    // 5. Configurar Máscara para o Telefone (WhatsApp) do usuário
    DOM.userPhone.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "");
        if (val.length > 11) {
            val = val.substring(0, 11);
        }
        
        let formatted = "";
        if (val.length > 0) {
            formatted += "(" + val.substring(0, 2);
        }
        if (val.length > 2) {
            formatted += ") " + val.substring(2, 7);
        }
        if (val.length > 7) {
            formatted += "-" + val.substring(7, 11);
        }
        e.target.value = formatted;
        render();
    });

    // Limpar marcações de erro ao digitar
    DOM.userName.addEventListener("input", () => DOM.userName.classList.remove("input-error"));
    DOM.userPhone.addEventListener("input", () => DOM.userPhone.classList.remove("input-error"));
    DOM.artLink.addEventListener("input", () => DOM.artLink.classList.remove("input-error"));

    // 6. Evento do Botão de WhatsApp (com Validação e Redirecionamento)
    DOM.btnWhatsapp.addEventListener("click", handleOrderSubmit);

    // 7. Carregar primeira categoria por padrão
    buildCategoryOptions();
    buildQuantitiesGrid();
    render();
}

// ============================================
// LÓGICA DE TRANSIÇÃO E MONTAGEM DE DOM
// ============================================

/**
 * Altera a categoria ativa e redefine padrões
 */
function changeCategory(category) {
    state.category = category;
    
    // Atualiza classes ativas nas abas
    DOM.categoryTabs.forEach(tab => {
        if (tab.getAttribute("data-category") === category) {
            tab.classList.add("active");
        } else {
            tab.classList.remove("active");
        }
    });

    // Define valores padrão para a nova categoria
    if (category === "vinil") {
        state.size = "5x5";
        state.finish = "redondo";
    } else if (category === "lacre") {
        state.size = "4x10";
        state.finish = "formato1";
    } else if (category === "saborValidade") {
        state.size = "4x5 a";
        state.finish = "modelo1";
    } else if (category === "marmitas") {
        state.size = "12x8";
        state.finish = "padrao";
    }

    // Reconstrói as opções de tamanho e acabamento
    buildCategoryOptions();
    render();
}

/**
 * Reconstrói seletores de Tamanho e Acabamento
 */
function buildCategoryOptions() {
    const config = CONFIG_DATA[state.category];
    
    // 1. Montar Tamanhos
    DOM.sizesGrid.innerHTML = "";
    config.sizes.forEach(sizeVal => {
        const optionWrapper = document.createElement("div");
        optionWrapper.className = "chip-option";
        
        const uniqueId = `size_${sizeVal}`;
        const checked = state.size === sizeVal ? "checked" : "";
        
        optionWrapper.innerHTML = `
            <input type="radio" name="Tamanho" id="${uniqueId}" value="${sizeVal}" ${checked}>
            <label for="${uniqueId}" class="chip-option__label">${sizeVal}</label>
        `;
        
        DOM.sizesGrid.appendChild(optionWrapper);
        
        // Listener
        optionWrapper.querySelector("input").addEventListener("change", (e) => {
            state.size = e.target.value;
            render();
        });
    });

    // 2. Montar Acabamentos/Formatos
    DOM.finishesGrid.innerHTML = "";
    
    // Define a classe da grid se for Lacres (apenas 2 opções, fica melhor em 2 colunas)
    if (state.category === "lacre") {
        DOM.finishesGrid.className = "cards-grid cards-grid--two-columns";
    } else {
        DOM.finishesGrid.className = "cards-grid";
    }

    config.finishes.forEach(finishVal => {
        const cardWrapper = document.createElement("div");
        cardWrapper.className = "card-option";
        
        const uniqueId = `finish_${finishVal.id}`;
        const checked = state.finish === finishVal.id ? "checked" : "";
        
        cardWrapper.innerHTML = `
            <input type="radio" name="Acabamento" id="${uniqueId}" value="${finishVal.id}" ${checked}>
            <label for="${uniqueId}" class="card-option__label">
                <span class="card-option__icon">${finishVal.icon}</span>
                <span class="card-option__title">${finishVal.name}</span>
                <span class="card-option__desc">${finishVal.desc}</span>
            </label>
        `;
        
        DOM.finishesGrid.appendChild(cardWrapper);
        
        // Listener
        cardWrapper.querySelector("input").addEventListener("change", (e) => {
            state.finish = e.target.value;
            render();
        });
    });
}

/**
 * Constrói a grade fixa de quantidades
 */
function buildQuantitiesGrid() {
    const quantities = [100, 300, 500, 1000];
    DOM.quantitiesGrid.innerHTML = "";
    
    quantities.forEach(qVal => {
        const optionWrapper = document.createElement("div");
        optionWrapper.className = "chip-option";
        
        const uniqueId = `qty_${qVal}`;
        const checked = state.qty === qVal ? "checked" : "";
        
        optionWrapper.innerHTML = `
            <input type="radio" name="Quantidade" id="${uniqueId}" value="${qVal}" ${checked}>
            <label for="${uniqueId}" class="chip-option__label">${qVal} un</label>
        `;
        
        DOM.quantitiesGrid.appendChild(optionWrapper);
        
        // Listener
        optionWrapper.querySelector("input").addEventListener("change", (e) => {
            state.qty = parseInt(e.target.value, 10);
            render();
        });
    });
}

/**
 * Altera o tipo de material e atualiza classe dos botões
 */
function changeMaterial(material) {
    state.material = material;
    
    DOM.materialBtns.forEach(btn => {
        if (btn.getAttribute("data-material") === material) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    render();
}

// ============================================
// ENVIO E VALIDAÇÃO DE ORÇAMENTO
// ============================================

/**
 * Executa validações no formulário e envia dados ao WhatsApp
 */
function handleOrderSubmit(e) {
    e.preventDefault();
    
    // Limpar erros prévios
    DOM.userName.classList.remove("input-error");
    DOM.userPhone.classList.remove("input-error");
    DOM.artLink.classList.remove("input-error");
    
    const name = DOM.userName.value.trim();
    const phone = DOM.userPhone.value.trim();
    const artSourceRadio = document.querySelector('input[name="artSource"]:checked');
    const artSource = artSourceRadio ? artSourceRadio.value : "file";
    const file = DOM.artFile.files[0];
    const link = DOM.artLink.value.trim();
    
    let isValid = true;
    
    // Validar Nome
    if (!name) {
        DOM.userName.classList.add("input-error");
        DOM.userName.focus();
        isValid = false;
    }
    
    // Validar Telefone
    if (!phone || phone.length < 14) {
        DOM.userPhone.classList.add("input-error");
        if (isValid) {
            DOM.userPhone.focus();
        }
        isValid = false;
    }
    
    // Validar Link se selecionado
    if (artSource === "link" && !link) {
        DOM.artLink.classList.add("input-error");
        if (isValid) {
            DOM.artLink.focus();
        }
        isValid = false;
    }
    
    if (!isValid) {
        return;
    }
    
    // Compilar dados de orçamento
    const config = CONFIG_DATA[state.category];
    const activeFinishObj = config.finishes.find(f => f.id === state.finish);
    
    const basePrice = config.prices[state.size][state.qty];
    const multiplier = config.multiplier[state.finish] || 1.0;
    const totalPrice = basePrice * multiplier;
    const formattedPrice = formatCurrency(totalPrice);
    
    // Configurar estado do botão (Enviando...)
    const originalBtnHTML = DOM.btnWhatsapp.innerHTML;
    DOM.btnWhatsapp.style.pointerEvents = "none";
    DOM.btnWhatsapp.style.opacity = "0.7";
    DOM.btnWhatsapp.innerHTML = `
        <span class="spinner"></span>
        Enviando dados e arte...
    `;
    
    // Atualiza os inputs ocultos adicionais do form antes de submeter
    if (DOM.hiddenCategory) DOM.hiddenCategory.value = config.name;
    if (DOM.hiddenMaterial) DOM.hiddenMaterial.value = formatMaterialName(state.material);
    if (DOM.hiddenPrice) DOM.hiddenPrice.value = formattedPrice;
    
    // Texto do Envio da Arte
    let artText = "";
    if (artSource === "file") {
        if (file) {
            artText = `Arquivo: ${file.name} (Enviado em anexo por e-mail)`;
        } else {
            artText = `Enviarei o arquivo de imagem/PDF no chat do WhatsApp`;
        }
    } else {
        artText = `Link da arte (Canva/Drive): ${link}`;
    }
    
    // Função auxiliar para disparar o WhatsApp
    const openWhatsApp = () => {
        // Restaurar botão
        DOM.btnWhatsapp.style.pointerEvents = "auto";
        DOM.btnWhatsapp.style.opacity = "1";
        DOM.btnWhatsapp.innerHTML = originalBtnHTML;
        
        // Mensagem formatada substituindo emojis por "--" e asteriscos removidos
        const msg = `Olá, OuseDesign! Gostaria de encomendar adesivos com os seguintes detalhes:

-- Nome: ${name}
-- WhatsApp: ${phone}

-- Produto: ${config.name}
-- Tamanho: ${state.size} cm
-- Acabamento: ${activeFinishObj ? activeFinishObj.name : "-"}
-- Material: ${formatMaterialName(state.material)}
-- Quantidade: ${state.qty} unidades
-- Preço Estimado: ${formattedPrice}

-- Arte do Produto: 
${artText}

Podemos dar andamento no meu pedido?`;

        const whatsappPhone = "5582993125895";
        const wpUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(msg)}`;
        window.open(wpUrl, "_blank");
    };
    
    // Submeter formulário nativamente usando o target hidden iframe
    if (DOM.adesivosForm) {
        try {
            DOM.adesivosForm.submit();
        } catch (e) {
            console.error("Form submit error", e);
        }
    }
    
    // Aguarda um pequeno delay para a transmissão e redireciona para o WhatsApp
    setTimeout(() => {
        openWhatsApp();
    }, 2000);
}

// ============================================
// ATUALIZAÇÃO DA TELA (Render)
// ============================================

function render() {
    const config = CONFIG_DATA[state.category];
    const activeFinishObj = config.finishes.find(f => f.id === state.finish);
    
    // 1. Atualizar textos de resumo
    DOM.summaryProduct.textContent = config.name;
    DOM.summaryShape.textContent = activeFinishObj ? activeFinishObj.name : "-";
    DOM.summaryMaterial.textContent = formatMaterialName(state.material);
    DOM.summarySize.textContent = `${state.size} cm`;
    DOM.summaryQty.textContent = `${state.qty} unidades`;

    // 2. Calcular Preços
    const basePrice = config.prices[state.size][state.qty];
    const multiplier = config.multiplier[state.finish] || 1.0;
    const totalPrice = basePrice * multiplier;
    const unitPrice = totalPrice / state.qty;

    // Formatar como Real R$
    DOM.priceTotal.textContent = formatCurrency(totalPrice);
    DOM.priceUnit.textContent = `(${formatCurrency(unitPrice)} por unidade)`;

    // 3. Atualizar o Preview Visual do Adesivo
    updateStickerPreview(config, activeFinishObj);
}

/**
 * Gera o caminho SVG para o corte especial (Scallop/Ondulado de 16 ondas)
 */
function generateScallopPath(centerX, centerY, baseRadius, amplitude, scallopsCount) {
    let path = [];
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * 2 * Math.PI;
        const r = baseRadius + amplitude * Math.cos(scallopsCount * theta);
        const x = centerX + r * Math.cos(theta);
        const y = centerY + r * Math.sin(theta);
        if (i === 0) {
            path.push(`M ${x.toFixed(2)} ${y.toFixed(2)}`);
        } else {
            path.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
        }
    }
    path.push("Z");
    return path.join(" ");
}

/**
 * Gera o caminho SVG elíptico ondulado
 */
function generateScallopPathEllipse(centerX, centerY, rx, ry, ampX, ampY, scallopsCount) {
    let path = [];
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * 2 * Math.PI;
        const factor = Math.cos(scallopsCount * theta);
        const x = centerX + (rx + ampX * factor) * Math.cos(theta);
        const y = centerY + (ry + ampY * factor) * Math.sin(theta);
        if (i === 0) {
            path.push(`M ${x.toFixed(2)} ${y.toFixed(2)}`);
        } else {
            path.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
        }
    }
    path.push("Z");
    return path.join(" ");
}

/**
 * Ajusta formas, dimensões e design do adesivo simulado
 */
function updateStickerPreview(config, finishObj) {
    // Separamos largura e altura do tamanho
    const parts = state.size.split("x");
    let wVal = parseFloat(parts[0]);
    let hVal = parseFloat(parts[1]);
    
    // Se for formato horizontal "b", invertemos largura e altura
    if (state.size.includes("b")) {
        const temp = wVal;
        wVal = hVal;
        hVal = temp;
    }
    
    // Ajustar escala visual para caber proporcionalmente no canvas
    const maxVal = Math.max(wVal, hVal);
    let scalePercent = 60; // escala inicial
    
    if (state.category === "vinil") {
        scalePercent = 35 + ((maxVal - 3) / 7) * 35;
    } else if (state.category === "lacre") {
        scalePercent = 50 + ((maxVal - 6) / 9) * 35;
    } else {
        scalePercent = 55 + ((maxVal - 4) / 8) * 30;
    }
    
    let computedWidth = scalePercent;
    let computedHeight = scalePercent * (hVal / wVal);
    
    // Limitar a altura máxima a 85% do canvas para evitar corte vertical
    if (computedHeight > 85) {
        computedHeight = 85;
        computedWidth = 85 * (wVal / hVal);
    }
    
    DOM.stickerElement.style.width = `${computedWidth}%`;
    DOM.stickerElement.style.height = `${computedHeight}%`;
    DOM.stickerElement.style.aspectRatio = `${wVal} / ${hVal}`;
    
    // Atualizar as classes de formato do elemento
    DOM.stickerElement.className = "sticker-element"; // Reset
    DOM.stickerElement.classList.add(`size-${state.size.replace("x", "-").replace(/\s+/g, "-")}`);
    
    let pathD = "";
    
    // Resetar visibilidade das linhas pontilhadas e BG Sabor/Validade
    if (DOM.stickerSvgDottedCircle) DOM.stickerSvgDottedCircle.style.display = "none";
    if (DOM.stickerSvgDottedRect) DOM.stickerSvgDottedRect.style.display = "none";
    if (DOM.lacreX) DOM.lacreX.style.display = "none";
    if (DOM.saborValidadeWhiteBg) DOM.saborValidadeWhiteBg.style.display = "none";
    if (DOM.saborValidadeDotted) DOM.saborValidadeDotted.style.display = "none";

    // Adiciona classe de formato/acabamento
    if (state.category === "vinil") {
        if (state.finish === "redondo") {
            DOM.stickerElement.classList.add("shape-circle");
            pathD = "M 50 5 C 74.85 5 95 25.15 95 50 C 95 74.85 74.85 95 50 95 C 25.15 95 5 74.85 5 50 C 5 25.15 25.15 5 50 5 Z";
            if (DOM.stickerSvgDottedCircle) {
                DOM.stickerSvgDottedCircle.style.display = "block";
                DOM.stickerSvgDottedCircle.setAttribute("r", "36");
            }
        } else if (state.finish === "quadrado") {
            DOM.stickerElement.classList.add("shape-square");
            pathD = "M 17 5 L 83 5 A 12 12 0 0 1 95 17 L 95 83 A 12 12 0 0 1 83 95 L 17 95 A 12 12 0 0 1 5 83 L 5 17 A 12 12 0 0 1 17 5 Z";
            if (DOM.stickerSvgDottedRect) DOM.stickerSvgDottedRect.style.display = "block";
        } else if (state.finish === "especial") {
            DOM.stickerElement.classList.add("shape-special-cut");
            // Gera o contorno ondulado / festonê como na referência do cliente (16 lóbulos/ondas)
            pathD = generateScallopPath(50, 50, 41, 3.8, 16);
            if (DOM.stickerSvgDottedCircle) {
                DOM.stickerSvgDottedCircle.style.display = "block";
                DOM.stickerSvgDottedCircle.setAttribute("r", "32"); // Um pouco menor para ficar concêntrico com as ondas
            }
        }
    } else if (state.category === "lacre") {
        if (state.finish === "formato1") {
            if (state.size === "3x6") {
                DOM.stickerElement.classList.add("shape-double-circle-lacre");
                pathD = "M 35 48 A 45 22.5 0 1 1 65 48 C 63 49, 63 51, 65 52 A 45 22.5 0 1 1 35 52 C 37 51, 37 49, 35 48 Z";
            } else if (state.size === "4x9") {
                DOM.stickerElement.classList.add("shape-double-circle-long-lacre");
                pathD = "M 36 46 A 45 20 0 1 1 64 46 C 61 48, 61 52, 64 54 A 45 20 0 1 1 36 54 C 39 52, 39 48, 36 46 Z";
            } else if (state.size === "4x10") {
                DOM.stickerElement.classList.add("shape-double-circle-asymmetric-lacre");
                pathD = "M 35.2 37 A 45 18 0 1 1 64.8 37 C 63 39, 60 41, 60 44 L 60 76 C 60 79, 63 81, 66.8 82 A 22.5 9 0 1 1 33.2 82 C 37 81, 40 79, 40 76 L 40 44 C 40 41, 37 39, 35.2 37 Z";
                if (DOM.lacreX) {
                    DOM.lacreX.style.display = "block";
                    DOM.lacreX.setAttribute("d", "M 43.5 82.5 C 45 84.5, 48 86, 50 86 C 52 86, 55 84.5, 56.5 82.5 C 58 84.5, 55 87, 53 88 C 55 89, 58 91.5, 56.5 93.5 C 55 91.5, 52 90, 50 90 C 48 90, 45 91.5, 43.5 93.5 C 42 91.5, 45 89, 47 88 C 45 87, 42 84.5, 43.5 82.5 Z");
                }
            } else if (state.size === "4x12") {
                DOM.stickerElement.classList.add("shape-double-circle-asymmetric-lacre");
                pathD = "M 33.85 31 A 45 15 0 1 1 66.15 31 C 64 33, 60 35, 60 38 L 60 80 C 60 82.5, 63 84.5, 66.8 85.5 A 22.5 7.5 0 1 1 33.2 85.5 C 37 84.5, 40 82.5, 40 80 L 40 38 C 40 35, 36 33, 33.85 31 Z";
                if (DOM.lacreX) {
                    DOM.lacreX.style.display = "block";
                    DOM.lacreX.setAttribute("d", "M 43.5 85.92 C 45 87.58, 48 89.67, 50 89.67 C 52 89.67, 55 87.58, 56.5 85.92 C 58 87.58, 55 89.67, 53 90.5 C 55 91.33, 58 93.42, 56.5 95.08 C 55 93.42, 52 92.17, 50 92.17 C 48 92.17, 45 93.42, 43.5 95.08 C 42 93.42, 45 88.83, 47 90.5 C 45 89.67, 42 87.58, 43.5 85.92 Z");
                }
            } else if (state.size === "4x14") {
                DOM.stickerElement.classList.add("shape-double-circle-asymmetric-lacre");
                pathD = "M 33.9 27 A 45 12.85 0 1 1 66.1 27 C 64 29, 60 31, 60 33 L 60 81 C 60 83.5, 63 85.5, 66.1 87.5 A 22.5 6.43 0 1 1 33.9 87.5 C 37 85.5, 40 83.5, 40 81 L 40 33 C 40 31, 36 29, 33.9 27 Z";
                if (DOM.lacreX) {
                    DOM.lacreX.style.display = "block";
                    DOM.lacreX.setAttribute("d", "M 43.5 88.07 C 45 89.5, 48 90.57, 50 90.57 C 52 90.57, 55 89.5, 56.5 88.07 C 58 89.5, 55 91.29, 53 92 C 55 92.71, 58 93.43, 56.5 95.93 C 55 94.5, 52 93.43, 50 93.43 C 48 93.43, 45 94.5, 43.5 95.93 C 42 94.5, 45 92.71, 47 92 C 45 91.29, 42 89.5, 43.5 88.07 Z");
                }
            } else if (state.size === "4x15") {
                DOM.stickerElement.classList.add("shape-double-circle-asymmetric-lacre");
                pathD = "M 32 25 A 45 12 0 1 1 68 25 C 65 27, 60 29, 60 31 L 60 82 C 60 84.5, 63 86.5, 66.8 88.5 A 22.5 6 0 1 1 33.2 88.5 C 37 86.5, 40 84.5, 40 82 L 40 31 C 40 29, 35 27, 32 25 Z";
                if (DOM.lacreX) {
                    DOM.lacreX.style.display = "block";
                    DOM.lacreX.setAttribute("d", "M 43.5 88.83 C 45 90.17, 48 91.17, 50 91.17 C 52 91.17, 55 90.17, 56.5 88.83 C 58 90.17, 55 91.83, 53 92.5 C 55 93.17, 58 93.83, 56.5 96.17 C 55 94.83, 52 93.83, 50 93.83 C 48 93.83, 45 94.83, 43.5 96.17 C 42 94.83, 45 93.17, 47 92.5 C 45 91.83, 42 90.17, 43.5 88.83 Z");
                }
            } else {
                DOM.stickerElement.classList.add("shape-rect-lacre");
                pathD = "M 8 5 L 92 5 A 8 8 0 0 1 100 13 L 100 87 A 8 8 0 0 1 92 95 L 8 95 A 8 8 0 0 1 0 87 L 0 13 A 8 8 0 0 1 8 5 Z";
            }
        } else if (state.finish === "formato2") {
            DOM.stickerElement.classList.add("shape-rect");
            pathD = "M 5 5 L 95 5 A 4 4 0 0 1 99 9 L 99 91 A 4 4 0 0 1 95 95 L 5 95 A 4 4 0 0 1 1 91 L 1 9 A 4 4 0 0 1 5 5 Z";
        }
    } else if (state.category === "saborValidade") {
        const k = wVal / hVal;
        const isHorizontal = state.size.includes("b");

        if (state.finish === "modelo1" || state.finish === "modelo2") {
            DOM.stickerElement.classList.add("shape-sabor-validade-combined");
            if (isHorizontal) {
                const ry = 35;
                const rx = 35 / k;
                const x_rect_left = 58;
                const x_rect_right = 97;
                const dx = x_rect_left - 35;
                let y_offset = 0;
                if (Math.abs(dx) < rx) {
                    y_offset = ry * Math.sqrt(1 - (dx / rx) ** 2);
                }
                const y_bottom = 50 + y_offset;
                const y_top = 50 - y_offset;
                
                pathD = `M ${x_rect_left} ${y_top.toFixed(2)} ` +
                        `A ${rx.toFixed(2)} ${ry} 0 1 0 ${x_rect_left} ${y_bottom.toFixed(2)} ` +
                        `L ${x_rect_left} 90 ` +
                        `A 4 5 0 0 0 62 95 ` +
                        `L 93 95 ` +
                        `A 4 5 0 0 0 ${x_rect_right} 90 ` +
                        `L ${x_rect_right} 10 ` +
                        `A 4 5 0 0 0 93 5 ` +
                        `L 62 5 ` +
                        `A 4 5 0 0 0 ${x_rect_left} 10 ` +
                        `Z`;
            } else {
                const rx = 35;
                const ry = 35 * k;
                const y_rect_top = 58;
                const y_rect_bottom = 97;
                const dy = y_rect_top - 35;
                let x_offset = 0;
                if (Math.abs(dy) < ry) {
                    x_offset = rx * Math.sqrt(1 - (dy / ry) ** 2);
                }
                const x_right = 50 + x_offset;
                const x_left = 50 - x_offset;
                
                pathD = `M ${x_left.toFixed(2)} ${y_rect_top} ` +
                        `A ${rx} ${ry.toFixed(2)} 0 1 1 ${x_right.toFixed(2)} ${y_rect_top} ` +
                        `L 90 ${y_rect_top} ` +
                        `A 5 4 0 0 1 95 62 ` +
                        `L 95 93 ` +
                        `A 5 4 0 0 1 90 ${y_rect_bottom} ` +
                        `L 10 ${y_rect_bottom} ` +
                        `A 5 4 0 0 1 5 93 ` +
                        `L 5 62 ` +
                        `A 5 4 0 0 1 10 ${y_rect_top} ` +
                        `Z`;
            }

            if (DOM.saborValidadeWhiteBg) {
                DOM.saborValidadeWhiteBg.style.display = "block";
                if (state.finish === "modelo1") {
                    if (isHorizontal) {
                        DOM.saborValidadeWhiteBg.setAttribute("d", generateScallopPathEllipse(35, 50, 27 / k, 27, 2 / k, 2, 16));
                    } else {
                        DOM.saborValidadeWhiteBg.setAttribute("d", generateScallopPathEllipse(50, 35, 27, 27 * k, 2, 2 * k, 16));
                    }
                } else {
                    if (isHorizontal) {
                        DOM.saborValidadeWhiteBg.setAttribute("d", `M 35 50 m -${(27/k).toFixed(2)}, 0 a ${(27/k).toFixed(2)},27 0 1,0 ${(54/k).toFixed(2)},0 a ${(27/k).toFixed(2)},27 0 1,0 -${(54/k).toFixed(2)},0`);
                    } else {
                        DOM.saborValidadeWhiteBg.setAttribute("d", `M 50 35 m -27, 0 a 27,${(27*k).toFixed(2)} 0 1,0 54,0 a 27,${(27*k).toFixed(2)} 0 1,0 -54,0`);
                    }
                }
            }

            if (DOM.saborValidadeDotted) {
                DOM.saborValidadeDotted.style.display = "block";
                if (isHorizontal) {
                    DOM.saborValidadeDotted.setAttribute("d", `M 35 50 m -${(22/k).toFixed(2)}, 0 a ${(22/k).toFixed(2)},22 0 1,0 ${(44/k).toFixed(2)},0 a ${(22/k).toFixed(2)},22 0 1,0 -${(44/k).toFixed(2)},0`);
                } else {
                    DOM.saborValidadeDotted.setAttribute("d", `M 50 35 m -22, 0 a 22,${(22*k).toFixed(2)} 0 1,0 44,0 a 22,${(22*k).toFixed(2)} 0 1,0 -44,0`);
                }
            }

        } else if (state.finish === "modelo3") {
            DOM.stickerElement.classList.add("shape-sabor-validade-scallop-rect");
            if (isHorizontal) {
                pathD = generateScallopPathEllipse(50, 50, 45, 45 / k, 3.5, 3.5 / k, 24);
            } else {
                pathD = generateScallopPathEllipse(50, 50, 45 * k, 45, 3.5 * k, 3.5, 24);
            }
        } else {
            DOM.stickerElement.classList.add("shape-rect");
            pathD = "M 5 5 L 95 5 A 4 4 0 0 1 99 9 L 99 91 A 4 4 0 0 1 95 95 L 5 95 A 4 4 0 0 1 1 91 L 1 9 A 4 4 0 0 1 5 5 Z";
        }
    } else if (state.category === "marmitas") {
        DOM.stickerElement.classList.add("shape-rect");
        pathD = "M 5 5 L 95 5 A 4 4 0 0 1 99 9 L 99 91 A 4 4 0 0 1 95 95 L 5 95 A 4 4 0 0 1 1 91 L 1 9 A 4 4 0 0 1 5 5 Z";
    }

    // Setar o path gerado no SVG
    if (DOM.stickerSvgPath) {
        DOM.stickerSvgPath.setAttribute("d", pathD);
        const isOrangeBg = (state.category === "saborValidade" || (state.category === "lacre" && (
            state.finish === "formato2" ||
            (state.finish === "formato1" && (state.size === "3x6" || state.size === "4x9" || state.size === "4x10" || state.size === "4x12" || state.size === "4x14" || state.size === "4x15"))
        )));
        if (isOrangeBg) {
            DOM.stickerSvgPath.style.fill = "#f25a24"; // Laranja vibrante do lacre de segurança
        } else if (state.category === "vinil") {
            DOM.stickerSvgPath.style.fill = "#e88d67"; // Laranja pêssego padrão da Ouse
        } else if (state.category === "marmitas") {
            DOM.stickerSvgPath.style.fill = "#fefcd2"; // Amarelo claro/creme das marmitas
        } else {
            DOM.stickerSvgPath.style.fill = "#ffffff"; // Lacres brancos por padrão
        }
    }

    // Adiciona classe correspondente ao material selecionado
    DOM.stickerElement.classList.add(`material-${state.material}`);

    // Atualizar réguas de tamanho lateral
    DOM.sizeIndicatorH.textContent = `${wVal} cm`;
    DOM.sizeIndicatorV.textContent = `${hVal} cm`;

    // Modificar o design simulado interno
    const showDoubleTextLacre = (state.category === "lacre" && (
        state.finish === "formato2" ||
        (state.finish === "formato1" && (state.size === "3x6" || state.size === "4x9" || state.size === "4x10" || state.size === "4x12" || state.size === "4x14" || state.size === "4x15"))
    ));
    
    // Primeiro, restaurar displays padrão caso estivéssemos no modo de duplo círculo, sabor/validade ou marmitas
    if (DOM.stickerLacreDouble) DOM.stickerLacreDouble.style.display = "none";
    if (DOM.stickerSaborValidade) DOM.stickerSaborValidade.style.display = "none";
    if (DOM.stickerMarmitas) DOM.stickerMarmitas.style.display = "none";
    DOM.stickerLogoText.style.display = "block";
    DOM.stickerTypeText.style.display = "block";
    DOM.stickerDetailText.style.display = "block";
    if (DOM.stickerBadge) DOM.stickerBadge.style.display = "block";

    if (showDoubleTextLacre) {
        if (DOM.stickerLacreDouble) DOM.stickerLacreDouble.style.display = "block";
        DOM.stickerLogoText.style.display = "none";
        DOM.stickerTypeText.style.display = "none";
        DOM.stickerDetailText.style.display = "none";
        if (DOM.stickerBadge) DOM.stickerBadge.style.display = "none";
    } else if (state.category === "saborValidade") {
        if (DOM.stickerSaborValidade) DOM.stickerSaborValidade.style.display = "block";
        DOM.stickerLogoText.style.display = "none";
        DOM.stickerTypeText.style.display = "none";
        DOM.stickerDetailText.style.display = "none";
        if (DOM.stickerBadge) DOM.stickerBadge.style.display = "none";
    } else if (state.category === "marmitas") {
        if (DOM.stickerMarmitas) DOM.stickerMarmitas.style.display = "block";
        DOM.stickerLogoText.style.display = "none";
        DOM.stickerTypeText.style.display = "none";
        DOM.stickerDetailText.style.display = "none";
        if (DOM.stickerBadge) DOM.stickerBadge.style.display = "none";
    } else if (state.category === "vinil") {
        if (state.finish === "especial") {
            DOM.stickerLogoText.innerHTML = "SUA ARTE<br>AQUI";
            DOM.stickerTypeText.style.display = "none";
            DOM.stickerDetailText.style.display = "none";
            if (DOM.stickerBadge) DOM.stickerBadge.style.display = "none";
        } else {
            DOM.stickerLogoText.innerHTML = "Sua <span>Marca</span>";
            DOM.stickerTypeText.textContent = "PRODUTO PREMIUM";
            DOM.stickerDetailText.textContent = `Adesivo ${finishObj ? finishObj.name : ""}`;
            DOM.stickerTypeText.style.display = "block";
            DOM.stickerDetailText.style.display = "block";
            if (DOM.stickerBadge) {
                DOM.stickerBadge.style.display = "block";
                DOM.stickerBadge.style.backgroundColor = "var(--color-blue)";
            }
        }
    } else {
        DOM.stickerLogoText.innerHTML = "🔒 SECURITY SEAL";
        DOM.stickerTypeText.textContent = "Lacre de Segurança";
        DOM.stickerDetailText.textContent = "NÃO ACEITAR SE ROMPIDO";
        DOM.stickerTypeText.style.display = "block";
        DOM.stickerDetailText.style.display = "block";
        if (DOM.stickerBadge) {
            DOM.stickerBadge.style.display = "block";
            DOM.stickerBadge.style.backgroundColor = "#e25c5c"; // crachá vermelho para lacres
        }
    }
}

/**
 * Formata o identificador do material para exibição amigável
 */
function formatMaterialName(mat) {
    if (mat === "brilho") return "Vinil Brilho";
    if (mat === "fosco") return "Vinil Fosco";
    if (mat === "transparente") return "Vinil Transparente";
    return mat;
}

/**
 * Formata número em moeda brasileira R$
 */
function formatCurrency(val) {
    return val.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}
