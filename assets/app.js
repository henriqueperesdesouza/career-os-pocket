(() => {
  // Opcional para o futuro: cole aqui a URL do Google Apps Script Web App quando quiser ativar
  // a gravacao em Planilha Google + envio verificado por e-mail (enquanto vazio, libera o download direto).
  const LEAD_BACKEND_URL = "";
  const CONFIG_ASSET_URL = "./assets/config-v23.dat";
  const DOWNLOAD_FILENAME = "Configuracao_Career_OS_Pocket_Muse.txt";

  const COOLDOWN_MS = 10000;
  const VALID_BR_DDDS = new Set([
    "11","12","13","14","15","16","17","18","19",
    "21","22","24","27","28",
    "31","32","33","34","35","37","38",
    "41","42","43","44","45","46","47","48","49",
    "51","53","54","55",
    "61","62","63","64","65","66","67","68","69",
    "71","73","74","75","77","79",
    "81","82","83","84","85","86","87","88","89",
    "91","92","93","94","95","96","97","98","99"
  ]);

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  // Hero 3-photo real people carousel
  const heroCarousel = document.getElementById("hero-carousel");
  if (heroCarousel) {
    const slides = Array.from(heroCarousel.querySelectorAll(".hero-slide"));
    const dots = Array.from(heroCarousel.querySelectorAll(".hero-dot"));
    const captionEl = document.getElementById("hero-caption");
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    let currentSlide = 0;
    let autoTimer = null;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function goToSlide(idx) {
      currentSlide = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
      dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
      if (captionEl && slides[currentSlide]) {
        captionEl.textContent = slides[currentSlide].getAttribute("data-caption") || "";
      }
    }

    function startAuto() {
      if (prefersReduced || slides.length < 2) return;
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goToSlide(currentSlide + 1), 4800);
    }

    function stopAuto() {
      clearInterval(autoTimer);
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.getAttribute("data-hero-idx") || 0));
        startAuto();
      });
    });
    if (prevBtn) prevBtn.addEventListener("click", () => { goToSlide(currentSlide - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { goToSlide(currentSlide + 1); startAuto(); });

    heroCarousel.addEventListener("mouseenter", stopAuto);
    heroCarousel.addEventListener("mouseleave", startAuto);

    // Touch swipe on mobile
    let touchStartX = 0;
    heroCarousel.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    heroCarousel.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 40) {
        goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
        startAuto();
      }
    }, { passive: true });

    startAuto();
  }

  // Interactive 3-screen simulator
  const simData = {
    wa: {
      heading: "Uma mensagem limpa por dia útil, sem spam.",
      paragraph:
        'Todo dia útil, no horário que você escolher, chegam até 5 vagas confirmadas como abertas. Gostou da #12? Basta responder "CV 12" e ele devolve o PDF e o Word prontos para enviar.',
      bullets: [
        'Cada vaga tem um número fixo (<strong>#12</strong>) para pedir currículo em duas palavras',
        'Você pode ensinar novas regras a qualquer hora com <strong>"Preferência: ..."</strong>',
        'Precisa do arquivo de novo semanas depois? Mande <strong>"Reenviar CV 12"</strong>',
      ],
    },
    panel: {
      heading: "Salvo na Biblioteca do seu Muse, na sua cor favorita.",
      paragraph:
        "Além do WhatsApp, ele constrói dentro da sua conta um painel próprio (acessível em Biblioteca no app do Muse ou mandando 'Abrir painel'), com métricas e banco de dados real.",
      bullets: [
        "Só você tem acesso — os dados ficam exclusivamente na sua conta pessoal",
        "Baixe seus currículos em PDF e Word a qualquer hora na aba CV Pronto",
        "Acompanhe métricas de avanço e tudo o que ele já aprendeu sobre o seu gosto",
      ],
    },
    cv: {
      heading: "Engenharia ATS 2026 (Gupy, Workday) e escrita 100% humana.",
      paragraph:
        "Coluna única linear, datas padronizadas (MM/AAAA), filtro LGPD que remove CPF/RG de currículos antigos e zero porcentagens inventadas — pronto para a IA da Gupy e para o recrutador.",
      bullets: [
        "Nunca inventa experiências, faculdades, métricas ou ferramentas que você não tem",
        "Transforma áudios simples sobre sua rotina em pontos claros e naturais",
        "Entrega PDF selecionável + Word (.docx) com dica prática para portais de vaga",
      ],
    },
  };

  const simTabs = document.querySelectorAll(".sim-tab");
  const headingEl = document.getElementById("sim-heading");
  const paragraphEl = document.getElementById("sim-paragraph");
  const bulletsEl = document.getElementById("sim-bullets");

  const checkSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>';

  simTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sim;
      simTabs.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      document.querySelectorAll(".sim-pane").forEach((p) => p.classList.remove("active"));
      const targetPane = document.getElementById(`pane-${key}`);
      if (targetPane) targetPane.classList.add("active");

      const copy = simData[key];
      if (copy && headingEl && paragraphEl && bulletsEl) {
        headingEl.textContent = copy.heading;
        paragraphEl.textContent = copy.paragraph;
        bulletsEl.innerHTML = copy.bullets
          .map((item) => `<li>${checkSvg}<span>${item}</span></li>`)
          .join("");
      }
    });
  });

  // Mini panel tab interactive demo
  const mpContainer = document.getElementById("mp-cards-container");
  const mpTemplates = {
    novas: `
      <div class="mp-card">
        <div class="fc-header"><span class="fc-id">#12 · HÍBRIDO · GUPY</span><span class="fc-score">92 / 100</span></div>
        <div class="fc-title">Assistente Administrativo</div>
        <div class="fc-meta">Natura · São Paulo, SP · Botão ativo</div>
        <div class="mp-gap">Ponto de atenção: pede tabela dinâmica no Excel.</div>
        <div class="mp-actions"><span class="mp-btn primary">Aprovar</span><span class="mp-btn">Salvar</span><span class="mp-btn">Abrir vaga</span></div>
      </div>
      <div class="mp-card">
        <div class="fc-header"><span class="fc-id">#14 · REMOTO · INDEED</span><span class="fc-score">87 / 100</span></div>
        <div class="fc-title">Analista de Atendimento Jr</div>
        <div class="fc-meta">Localiza · Remoto · CLT</div>
        <div class="mp-actions"><span class="mp-btn primary">Aprovar</span><span class="mp-btn">Descartar</span></div>
      </div>`,
    cv: `
      <div class="mp-card">
        <div class="fc-header"><span class="fc-id">#09 · CV PRONTO</span><span class="fc-score">94 / 100</span></div>
        <div class="fc-title">Auxiliar de Operações e Logística</div>
        <div class="fc-meta">Mercado Livre · Cajamar / SP · PDF + DOCX anexados</div>
        <div class="mp-actions"><span class="mp-btn primary">Baixar PDF</span><span class="mp-btn">Baixar Word</span><span class="mp-btn">Copiar Mensagem</span></div>
      </div>`,
    entrevista: `
      <div class="mp-card">
        <div class="fc-header"><span class="fc-id">#05 · ENTREVISTA</span><span class="fc-score">90 / 100</span></div>
        <div class="fc-title">Assistente Financeiro</div>
        <div class="fc-meta">Raia Drogasil · Dossiê da empresa e roteiro prontos</div>
        <div class="mp-actions"><span class="mp-btn primary">Ver Dossiê de Entrevista</span></div>
      </div>`,
  };

  document.querySelectorAll("[data-mptab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-mptab]").forEach((b) => b.classList.toggle("active", b === btn));
      if (mpContainer && mpTemplates[btn.dataset.mptab]) {
        mpContainer.innerHTML = mpTemplates[btn.dataset.mptab];
      }
    });
  });

  // CV Before / After switcher
  const cvContent = document.getElementById("cv-preview-content");
  const cvModes = {
    depois: `
      <div class="cv-sheet-name">Carlos Eduardo Silva</div>
      <div style="font-size:0.7rem;color:#4F5659;margin-top:2px">Campinas, SP | (19) 99999-0000 | carlos@email.com</div>
      <div class="cv-sheet-sec">Resumo Profissional</div>
      <div>Profissional administrativo com 3 anos de prática em conferência de notas fiscais, controle de estoque no Excel e atendimento a fornecedores, reduzindo divergências de entrega.</div>
      <div class="cv-sheet-sec">Competências</div>
      <div>• Excel (PROCV, controle de planilhas), emissão e conferência de NF, organização de documentos e atendimento.</div>
      <div class="cv-sheet-sec">Experiência Profissional</div>
      <div><strong>Auxiliar Administrativo | Distribuidora Paulista — Campinas, SP</strong><br><em>02/2023 – 11/2026</em><br>• Organizei a conferência diária de notas fiscais em planilha própria no Excel, evitando erros de cobrança e devoluções.</div>`,
    antes: `
      <div class="fc-id" style="display:inline-block;margin-bottom:10px">ÁUDIO ENVIADO NO WHATSAPP (0:22)</div>
      <p style="font-size:0.86rem;color:#14181A;line-height:1.6">"Ó, eu trabalhei três anos numa distribuidora aqui em Campinas. Eu que conferia as notas fiscais que chegavam, montei uma planilha no Excel com PROCV pra bater o estoque e parou de dar aqueles erros de cobrança com fornecedor..."</p>
      <div class="mp-gap" style="margin-top:14px">O sistema organiza seu relato real em coluna única com datas MM/AAAA, sem inventar números e sem palavras robóticas.</div>`,
  };

  document.querySelectorAll("[data-cvmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cvmode]").forEach((b) => b.classList.toggle("active", b === btn));
      if (cvContent && cvModes[btn.dataset.cvmode]) {
        cvContent.innerHTML = cvModes[btn.dataset.cvmode];
      }
    });
  });

  // --- Mandatory Beta Form + Terms Gate (Immediate Direct Download) ---
  const modal = document.getElementById("gate-modal");
  const closeBtn = document.getElementById("gate-close");
  const form = document.getElementById("lead-gate-form");
  const hpInput = document.getElementById("lead-website");
  const nameInput = document.getElementById("lead-name");
  const phoneInput = document.getElementById("lead-phone");
  const emailInput = document.getElementById("lead-email");
  const termsInput = document.getElementById("lead-terms");
  const mentorInput = document.getElementById("lead-mentorship");
  const errorBox = document.getElementById("lead-error");
  const successBox = document.getElementById("lead-success");
  const submitBtn = document.getElementById("lead-submit-btn");
  const unlockedBox = document.getElementById("unlocked-box");
  const unlockedDownloadBtn = document.getElementById("unlocked-download-btn");
  const unlockedCopyBtn = document.getElementById("unlocked-copy-btn");

  let pendingIntent = "download";
  let modalOpenedAt = 0;
  let lastSubmitAt = 0;

  function formatBrPhone(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits.length ? `(${digits}` : "";
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  function isValidBrPhone(digits) {
    if (digits.length !== 10 && digits.length !== 11) return false;
    if (/^(\d)\1+$/.test(digits)) return false;
    if (!VALID_BR_DDDS.has(digits.slice(0, 2))) return false;
    if (digits.length === 11 && digits[2] !== "9") return false;
    return true;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = formatBrPhone(phoneInput.value);
    });
  }

  function showError(msg) {
    if (successBox) successBox.classList.remove("visible");
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.classList.add("visible");
  }

  function showSuccess(msg) {
    if (errorBox) errorBox.classList.remove("visible");
    if (!successBox) return;
    successBox.textContent = msg;
    successBox.classList.add("visible");
  }

  function clearFeedback() {
    if (errorBox) {
      errorBox.textContent = "";
      errorBox.classList.remove("visible");
    }
    if (successBox) {
      successBox.textContent = "";
      successBox.classList.remove("visible");
    }
  }

  function openGate(intent) {
    pendingIntent = intent || "download";
    clearFeedback();
    modalOpenedAt = Date.now();
    if (submitBtn) {
      submitBtn.textContent =
        pendingIntent === "copy"
          ? "Aceitar e Copiar Configuração Agora"
          : "Aceitar e Baixar Configuração Agora";
    }
    if (modal) {
      modal.classList.add("open");
      setTimeout(() => nameInput && nameInput.focus(), 80);
    }
  }

  function closeGate() {
    if (modal) modal.classList.remove("open");
  }

  document.querySelectorAll("[data-open-gate]").forEach((btn) => {
    btn.addEventListener("click", () => openGate(btn.getAttribute("data-open-gate")));
  });

  if (closeBtn) closeBtn.addEventListener("click", closeGate);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeGate();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGate();
  });

  async function fetchConfigContent() {
    const res = await fetch(CONFIG_ASSET_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error("Falha ao carregar configuração");
    return await res.text();
  }

  async function triggerConfigDownload() {
    const content = await fetchConfigContent();
    const blob = new Blob([content], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = DOWNLOAD_FILENAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function copyConfigToClipboard() {
    const content = await fetchConfigContent();
    await navigator.clipboard.writeText(content);
  }

  function validateLead() {
    const name = (nameInput?.value || "").trim();
    const phoneDigits = (phoneInput?.value || "").replace(/\D/g, "");
    const email = (emailInput?.value || "").trim().toLowerCase();
    const termsOk = Boolean(termsInput?.checked);

    if (hpInput && hpInput.value.trim() !== "") {
      return null; // Bot honeypot
    }
    if (name.length < 3 || !name.includes(" ")) {
      showError("Por favor, informe seu nome e sobrenome.");
      nameInput?.focus();
      return null;
    }
    if (!isValidBrPhone(phoneDigits)) {
      showError("Informe um WhatsApp ou telefone brasileiro válido com DDD real (ex.: 11 99999-9999).");
      phoneInput?.focus();
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      showError("Informe um endereço de e-mail válido.");
      emailInput?.focus();
      return null;
    }
    if (!termsOk) {
      showError("É obrigatório marcar o aceite do Termo de Uso e Isenção de Responsabilidade.");
      termsInput?.focus();
      return null;
    }

    const elapsedMs = Date.now() - modalOpenedAt;
    if (elapsedMs < 2000) {
      showError("Aguarde um instante, confira seus dados e clique novamente.");
      return null;
    }

    if (Date.now() - lastSubmitAt < COOLDOWN_MS) {
      showError("Aguarde alguns segundos antes de solicitar novamente.");
      return null;
    }

    return {
      nome: name,
      whatsapp: phoneInput.value.trim(),
      email,
      termsAccepted: true,
      interesseMentoria: Boolean(mentorInput?.checked),
      website: "",
      elapsedMs,
    };
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearFeedback();
      const payload = validateLead();
      if (!payload) return;

      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Liberando arquivo...";

      try {
        // Se futuramente um backend serverless estiver configurado, registra silenciosamente
        if (LEAD_BACKEND_URL) {
          fetch(LEAD_BACKEND_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
          }).catch(() => null);
        }

        if (pendingIntent === "copy") {
          await copyConfigToClipboard();
          showSuccess("Configuração copiada! Agora abra o aplicativo do Muse no celular e cole ou anexe na conversa.");
          showToast("Configuração copiada!");
        } else {
          await triggerConfigDownload();
          showSuccess("Download liberado! Agora abra o aplicativo do Muse, toque em '+' (anexar) e envie o arquivo baixado.");
          showToast("Download iniciado!");
        }

        lastSubmitAt = Date.now();
        if (unlockedBox) unlockedBox.classList.add("visible");
      } catch {
        showError("Não foi possível liberar o arquivo agora. Tente novamente em instantes.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  if (unlockedDownloadBtn) {
    unlockedDownloadBtn.addEventListener("click", async () => {
      try {
        await triggerConfigDownload();
        showToast("Download iniciado novamente!");
      } catch {
        showToast("Não foi possível iniciar o download.");
      }
    });
  }

  if (unlockedCopyBtn) {
    unlockedCopyBtn.addEventListener("click", async () => {
      try {
        await copyConfigToClipboard();
        showToast("Configuração copiada para a área de transferência!");
      } catch {
        showToast("Não foi possível copiar neste navegador.");
      }
    });
  }

  // Copy command examples
  document.querySelectorAll("[data-copy]").forEach((card) => {
    card.addEventListener("click", async () => {
      const cmd = card.getAttribute("data-copy");
      if (!cmd) return;
      try {
        await navigator.clipboard.writeText(cmd);
        showToast(`Comando copiado: "${cmd}"`);
      } catch {
        showToast(`Exemplo: ${cmd}`);
      }
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
