(() => {
  const CONFIG_ASSET_URL = "./assets/config-v24.dat";
  const DOWNLOAD_FILENAME = "Configuracao_Career_OS_Pocket_Muse_v2.4.0-beta.txt";

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3400);
  }

  // Hero 3-photo real people carousel
  const heroCarousel = document.getElementById("hero-carousel");
  if (heroCarousel) {
    const slides = Array.from(heroCarousel.querySelectorAll(".hero-slide"));
    const dots = Array.from(document.querySelectorAll(".hero-dot"));
    const captionEl = document.getElementById("hero-caption");
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    let currentSlide = 0;
    let autoTimer = null;
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      heading: "Uma mensagem limpa por dia útil, no horário que você escolher.",
      paragraph:
        'Nos dias úteis, o assistente busca até 5 vagas com inscrição confirmada como aberta (e se não houver nenhuma boa no dia, avisa com honestidade). Gostou da #12? Basta responder "CV 12" para gerar o PDF e o Word.',
      bullets: [
        'Cada vaga recebe um número fixo (<strong>#12</strong>) para comandos rápidos como <strong>CV 12</strong> ou <strong>Apliquei 12</strong>',
        'Ensine regras novas a qualquer momento com <strong>"Preferência: ..."</strong>',
        'Precisa do documento depois? Mande <strong>"Reenviar CV 12"</strong>',
      ],
    },
    panel: {
      heading: "Salvo na Biblioteca do seu Muse, na sua cor favorita.",
      paragraph:
        "Além do WhatsApp, a configuração orienta o Muse a montar um painel na sua conta (acessível em Biblioteca no app ou mandando 'Abrir painel'), mostrando data da última atualização e status real da busca.",
      bullets: [
        "Organizado no ambiente da sua própria conta pessoal do Muse",
        "Baixe PDF e Word em CV Pronto e marque 'Já me apliquei' com 1 toque",
        "Acompanhe métricas de avanço e regras aprendidas com seus feedbacks",
      ],
    },
    cv: {
      heading: "Boas práticas de compatibilidade ATS e escrita natural.",
      paragraph:
        "Coluna única linear, datas MM/AAAA, filtro LGPD que remove CPF/RG de currículos antigos e zero porcentagens inventadas — pronto para revisão humana antes de enviar.",
      bullets: [
        "Nunca inventa experiências, faculdades, métricas ou ferramentas que você não tem",
        "Transforma áudios simples sobre sua rotina em pontos claros e objetivos",
        "Entrega PDF selecionável + Word (.docx) com dica prática para portais como Gupy",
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
        <div class="fc-header"><span class="fc-id">#12 · HÍBRIDO · GUPY</span><span class="fc-score">88 / 100</span></div>
        <div class="fc-title">Assistente Administrativo</div>
        <div class="fc-meta">Empresa Exemplo · São Paulo, SP · Aberta</div>
        <div class="mp-gap">Ponto de atenção: pede tabela dinâmica no Excel.</div>
        <div class="mp-actions"><span class="mp-btn primary">Aprovar</span><span class="mp-btn">Salvar</span><span class="mp-btn">Abrir vaga</span></div>
      </div>
      <div class="mp-card">
        <div class="fc-header"><span class="fc-id">#14 · REMOTO · INDEED</span><span class="fc-score">84 / 100</span></div>
        <div class="fc-title">Analista de Atendimento Jr</div>
        <div class="fc-meta">Empresa Exemplo 2 · Remoto · CLT</div>
        <div class="mp-actions"><span class="mp-btn primary">Aprovar</span><span class="mp-btn">Descartar</span></div>
      </div>`,
    cv: `
      <div class="mp-card">
        <div class="fc-header"><span class="fc-id">#09 · CV PRONTO</span><span class="fc-score">90 / 100</span></div>
        <div class="fc-title">Auxiliar de Operações e Logística</div>
        <div class="fc-meta">Empresa Exemplo 3 · PDF + DOCX anexados</div>
        <div class="mp-actions"><span class="mp-btn primary">Baixar PDF</span><span class="mp-btn">Baixar Word</span><span class="mp-btn">Já me apliquei</span></div>
      </div>`,
    entrevista: `
      <div class="mp-card">
        <div class="fc-header"><span class="fc-id">#05 · ENTREVISTA</span><span class="fc-score">89 / 100</span></div>
        <div class="fc-title">Assistente Financeiro</div>
        <div class="fc-meta">Empresa Exemplo 4 · Dossiê e roteiro prontos</div>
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

  // CV Before / After switcher (ilustrativo)
  const cvContent = document.getElementById("cv-preview-content");
  const cvModes = {
    depois: `
      <div class="cv-sheet-name">Carlos Eduardo Silva</div>
      <div style="font-size:0.7rem;color:#4F5659;margin-top:2px">Campinas, SP | (19) 99999-0000 | carlos@exemplo.com</div>
      <div class="cv-sheet-sec">Resumo Profissional</div>
      <div>Profissional administrativo com experiência prática em conferência de notas fiscais, controle de estoque no Excel e atendimento a fornecedores, ajudando a reduzir divergências de entrega.</div>
      <div class="cv-sheet-sec">Competências</div>
      <div>• Excel (PROCV, controle de planilhas), conferência de NF, organização documental e atendimento.</div>
      <div class="cv-sheet-sec">Experiência Profissional</div>
      <div><strong>Auxiliar Administrativo | Distribuidora Exemplo — Campinas, SP</strong><br><em>02/2023 – Atual</em><br>• Organizei a conferência diária de notas fiscais em planilha no Excel, evitando erros de cobrança e devoluções.</div>`,
    antes: `
      <div class="fc-id" style="display:inline-block;margin-bottom:10px">ÁUDIO ILUSTRATIVO NO WHATSAPP (0:22)</div>
      <p style="font-size:0.86rem;color:#14181A;line-height:1.6">"Ó, eu trabalho desde fevereiro de 2023 numa distribuidora aqui em Campinas. Eu que confiro as notas fiscais que chegam, montei uma planilha no Excel com PROCV pra bater o estoque e parou de dar erro de cobrança com fornecedor..."</p>
      <div class="mp-gap" style="margin-top:14px">Organiza seu relato real em coluna única com datas MM/AAAA, sem inventar números e sem palavras robóticas.</div>`,
  };

  document.querySelectorAll("[data-cvmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-cvmode]").forEach((b) => b.classList.toggle("active", b === btn));
      if (cvContent && cvModes[btn.dataset.cvmode]) {
        cvContent.innerHTML = cvModes[btn.dataset.cvmode];
      }
    });
  });

  // Direct 1-click download & mobile/iPhone-safe copy (no form gate during Beta)
  let cachedConfigText = null;

  async function loadConfigText() {
    if (cachedConfigText) return cachedConfigText;
    const res = await fetch(CONFIG_ASSET_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error("Falha ao carregar configuração");
    cachedConfigText = await res.text();
    return cachedConfigText;
  }

  async function copyTextReliable(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below for iOS Safari / WhatsApp in-app browser
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }

  document.querySelectorAll('[data-action="download"]').forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        const content = await loadConfigText();
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = DOWNLOAD_FILENAME;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        showToast("Download iniciado! Agora anexe o arquivo no '+' dentro do Muse.");
      } catch {
        showToast("Não foi possível baixar neste navegador. Tente o botão 'Copiar Configuração'.");
      }
    });
  });

  document.querySelectorAll('[data-action="copy"]').forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        const content = await loadConfigText();
        const ok = await copyTextReliable(content);
        showToast(
          ok
            ? "Configuração copiada! Agora cole diretamente numa conversa do Muse."
            : "Toque em 'Baixar Configuração Grátis' para salvar o arquivo no celular."
        );
      } catch {
        showToast("Toque em 'Baixar Configuração Grátis' para salvar no celular.");
      }
    });
  });

  // Copy command examples
  document.querySelectorAll("[data-copy]").forEach((card) => {
    card.addEventListener("click", async () => {
      const cmd = card.getAttribute("data-copy");
      if (!cmd) return;
      const ok = await copyTextReliable(cmd);
      showToast(ok ? `Comando copiado: "${cmd}"` : `Exemplo: ${cmd}`);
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
