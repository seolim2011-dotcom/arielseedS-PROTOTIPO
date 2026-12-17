/* ==========================================================
   Ari-el Seeds: monta cabeçalho, rodapé e as páginas do catálogo
   a partir de dados/produtos.js, dados/contatos.js e dados/depoimentos.js.
   Cada página HTML diz o que é em <body data-pagina="...">.
   ========================================================== */
(function () {
  "use strict";

  /* ---------- CONFIGURAÇÃO: preencha com os dados da empresa ---------- */
  var SITE = {
    nome: "Ari-el Seeds",
    instagram: "https://instagram.com/ari_elseeds",
    /* WhatsApp geral para orçamentos, só números com DDI (ex.: "5541999999999").
       Vazio: o botão "Pedir orçamento" leva à página Contato, onde o cliente escolhe o consultor. */
    whatsapp: "",
    /* ID do Google Analytics 4 (ex.: "G-ABC123"). Vazio: nenhum rastreamento. */
    analytics: "",
    /* Produtos em destaque na Home (slugs). Vazio: os 8 mais recentes. */
    destaques: [],
    empresa: {
      razao: "",     /* razão social */
      cnpj: "",
      renasem: "",
      endereco: "",
      email: ""
    }
  };

  /* ---------- TEXTOS (português / inglês) ---------- */
  var T = {
    pt: {
      pular: "Pular para o conteúdo", home: "Home", produtos: "Produtos", sobre: "Sobre", contato: "Contato",
      buscar: "Buscar", buscarProduto: "Buscar produto…", abrirMenu: "Abrir menu", outroIdioma: "English", siglaOutro: "EN",
      heroSelo: "Sementes de hortaliças",
      heroTitulo: "Sementes de hortaliças com ficha técnica completa e consultor na sua região",
      heroTexto: "65 variedades em 22 culturas, de alface e tomate a melão e mamão, para campo aberto, estufa e hidroponia.",
      verCatalogo: "Ver catálogo", falarConsultor: "Falar com um consultor",
      numVariedades: "variedades", numCulturas: "culturas", numRegioes: "regiões com consultor",
      culturasTitulo: "Escolha pela cultura", culturasSub: "Veja as variedades de cada hortaliça e compare as fichas técnicas.",
      variedade: "variedade", variedades: "variedades",
      destaquesTitulo: "Lançamentos e destaques", destaquesSub: "As variedades mais recentes do catálogo.", verTodos: "Ver todos os produtos",
      depoimentosTitulo: "Resultados no campo", depoimentosSub: "O que dizem os produtores que plantam Ari-el Seeds.",
      chamadaTitulo: "Quer saber qual variedade rende mais na sua região?",
      chamadaTexto: "Nossos consultores atendem o Sul, o Sudeste, o Centro-Oeste e o Nordeste.",
      catalogo: "Catálogo de produtos",
      catalogoIntro: "Filtre por cultura, ciclo, época de semeadura e tolerância a doenças.",
      filtros: "Filtros", mostrarFiltros: "Mostrar filtros", buscaNome: "Nome ou característica", cultura: "Cultura", todas: "Todas",
      ciclo: "Ciclo", qualquer: "Qualquer", ate60: "Até 60 dias", de61a90: "61 a 90 dias", mais90: "Mais de 90 dias",
      epoca: "Época de semeadura", anoTodo: "Semeadura o ano todo", tolerancia: "Tolerância a",
      limpar: "Limpar filtros", resultado: "variedade encontrada", resultados: "variedades encontradas",
      nenhum: "Nenhuma variedade com esses filtros.", ordenar: "Ordenar", alfabetica: "Ordem alfabética", recentes: "Mais recentes",
      caracteristicas: "Características", dadosTecnicos: "Dados técnicos", tolerancias: "Tolerâncias",
      codigo: "Código", doenca: "Doença / patógeno", nivel: "Nível", alta: "Alta (HR)", intermediaria: "Intermediária (IR)",
      pedirOrcamento: "Pedir orçamento", pedirWhats: "Pedir orçamento no WhatsApp", baixarPdf: "Baixar ficha em PDF",
      categoria: "Categoria", relacionados: "Produtos relacionados", naoEncontrado: "Produto não encontrado",
      catNaoEncontrada: "Categoria não encontrada", avisoIdioma: "",
      compararTitulo: "Compare as tolerâncias", compararSub: "Tolerância de cada variedade desta cultura. Passe o mouse sobre o código para ver a doença.",
      variedadeCol: "Variedade",
      contatoTitulo: "Fale com um consultor", contatoIntro: "Escolha o consultor da sua região e chame por e-mail ou WhatsApp.",
      orcamentoDe: "Pedido de orçamento: ", orcamentoDica: "Toque no telefone do consultor da sua região e a mensagem já vai pronta.",
      msgWhats: "Olá! Vim pelo site e gostaria de um orçamento da semente ",
      rodapeTexto: "Tecnologia e compromisso com qualidade em sementes de hortaliças.",
      navegue: "Navegue", empresa: "Empresa", termos: "Termos de conformidade", privacidade: "Política de privacidade",
      razao: "Razão social", cnpj: "CNPJ", renasem: "RENASEM", endereco: "Endereço", aPreencher: "a preencher",
      direitos: "Todos os direitos reservados.", voltarTopo: "Voltar ao topo", foto: "Foto",
      ficha: "Ficha técnica", geradoEm: "Gerado em"
    },
    en: {
      pular: "Skip to content", home: "Home", produtos: "Products", sobre: "About", contato: "Contact",
      buscar: "Search", buscarProduto: "Search products…", abrirMenu: "Open menu", outroIdioma: "Português", siglaOutro: "PT",
      heroSelo: "Vegetable seeds",
      heroTitulo: "Vegetable seeds with complete technical sheets and a consultant in your region",
      heroTexto: "65 varieties across 22 crops, from lettuce and tomato to melon and papaya, for open field, greenhouse and hydroponics.",
      verCatalogo: "View catalog", falarConsultor: "Talk to a consultant",
      numVariedades: "varieties", numCulturas: "crops", numRegioes: "regions with consultants",
      culturasTitulo: "Browse by crop", culturasSub: "See the varieties of each vegetable and compare their technical sheets.",
      variedade: "variety", variedades: "varieties",
      destaquesTitulo: "New and featured", destaquesSub: "The latest varieties in our catalog.", verTodos: "View all products",
      depoimentosTitulo: "Field results", depoimentosSub: "What growers who plant Ari-el Seeds say.",
      chamadaTitulo: "Want to know which variety performs best in your region?",
      chamadaTexto: "Our consultants cover the South, Southeast, Center-West and Northeast of Brazil.",
      catalogo: "Product catalog",
      catalogoIntro: "Filter by crop, cycle, sowing season and disease tolerance.",
      filtros: "Filters", mostrarFiltros: "Show filters", buscaNome: "Name or feature", cultura: "Crop", todas: "All",
      ciclo: "Cycle", qualquer: "Any", ate60: "Up to 60 days", de61a90: "61 to 90 days", mais90: "Over 90 days",
      epoca: "Sowing season", anoTodo: "Sowing all year round", tolerancia: "Tolerance to",
      limpar: "Clear filters", resultado: "variety found", resultados: "varieties found",
      nenhum: "No varieties match these filters.", ordenar: "Sort", alfabetica: "Alphabetical", recentes: "Newest",
      caracteristicas: "Features", dadosTecnicos: "Technical data", tolerancias: "Tolerances",
      codigo: "Code", doenca: "Disease / pathogen", nivel: "Level", alta: "High (HR)", intermediaria: "Intermediate (IR)",
      pedirOrcamento: "Request a quote", pedirWhats: "Request a quote on WhatsApp", baixarPdf: "Download sheet as PDF",
      categoria: "Category", relacionados: "Related products", naoEncontrado: "Product not found",
      catNaoEncontrada: "Category not found", avisoIdioma: "Technical sheets are available in Portuguese.",
      compararTitulo: "Compare tolerances", compararSub: "Tolerance of each variety of this crop. Hover over a code to see the disease.",
      variedadeCol: "Variety",
      contatoTitulo: "Talk to a consultant", contatoIntro: "Choose the consultant for your region and reach out by email or WhatsApp.",
      orcamentoDe: "Quote request: ", orcamentoDica: "Tap the phone number of your region's consultant and the message is ready to send.",
      msgWhats: "Hello! I found you on the website and would like a quote for the seed ",
      rodapeTexto: "Technology and commitment to quality in vegetable seeds.",
      navegue: "Browse", empresa: "Company", termos: "Compliance terms", privacidade: "Privacy policy",
      razao: "Company name", cnpj: "CNPJ", renasem: "RENASEM", endereco: "Address", aPreencher: "to be filled in",
      direitos: "All rights reserved.", voltarTopo: "Back to top", foto: "Photo",
      ficha: "Technical sheet", geradoEm: "Generated on"
    }
  };
  var LANG = (function () { try { return localStorage.getItem("idioma") === "en" ? "en" : "pt"; } catch (e) { return "pt"; } })();
  function t(k) { return (T[LANG] && T[LANG][k] != null) ? T[LANG][k] : T.pt[k]; }

  var ICONES = {
    seta: '<svg class="seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    setaDir: '<svg class="seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="currentColor"/><rect x="5.5" y="5.5" width="13" height="13" rx="3.5" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16" cy="8" r="1" fill="#fff"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    topo: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>',
    whats: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3z"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6M9 15l3 3 3-3"/></svg>',
    filtro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4-2v-4z"/></svg>'
  };

  var CATS = window.CATEGORIAS || [];
  var PRODS = window.PRODUTOS || [];

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function param(nome) { return new URLSearchParams(location.search).get(nome) || ""; }
  function cat(slug) { return CATS.find(function (c) { return c.slug === slug; }); }
  function nomeCat(c) { return c ? (LANG === "en" && c.en ? c.en : c.nome) : ""; }
  function filhas(slug) { return CATS.filter(function (c) { return c.pai === slug; }); }
  function raiz(slug) { var c = cat(slug); return c && c.pai ? c.pai : slug; }
  function linkCat(slug) { return "categoria.html?c=" + encodeURIComponent(slug); }
  function linkProd(slug) { return "produto.html?p=" + encodeURIComponent(slug); }
  function semAcento(s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function porNome(a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); }
  function produtosDe(slug) {
    var slugs = [slug].concat(filhas(slug).map(function (c) { return c.slug; }));
    return PRODS.filter(function (p) { return slugs.indexOf(p.categoria) >= 0; });
  }
  function titulo(txt, descricao) {
    document.title = txt ? txt + " – " + SITE.nome : SITE.nome + " – " + t("heroSelo");
    if (descricao) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", descricao);
    }
  }
  function dado(p, prefixo) {
    var d = (p.ficha.dados || []).find(function (x) { return semAcento(x.rotulo).indexOf(prefixo) === 0; });
    return d ? d.valor : "";
  }
  function cicloDias(p) { var m = dado(p, "ciclo").match(/\d+/); return m ? +m[0] : null; }
  function anoTodo(p) { return /ano todo/i.test(dado(p, "epoca")); }
  /* código de tolerância normalizado: "F2 = Fol" → "F2", "B (BW)" → "B" */
  function codigoTol(c) {
    var k = String(c || "").split("=")[0].replace(/\(.*?\)/g, "").trim().toUpperCase();
    return k && k.length <= 7 && !/\s/.test(k) ? k : "";
  }
  function rotuloTol(c) { return String(c || "").split("=")[0].replace(/\(.*?\)/g, "").trim(); }
  function tolDe(p) {
    var mapa = {};
    (p.ficha.tolerancias || []).forEach(function (x) {
      var k = codigoTol(x.codigo);
      if (k && !mapa[k]) mapa[k] = x;
    });
    return mapa;
  }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  /* ---------- cabeçalho e rodapé ---------- */
  function itemCat(c) {
    var sub = filhas(c.slug);
    if (!sub.length) return '<li><a href="' + linkCat(c.slug) + '">' + esc(nomeCat(c)) + "</a></li>";
    return '<li class="tem-sub"><a href="' + linkCat(c.slug) + '">' + esc(nomeCat(c)) + ICONES.setaDir + "</a>" +
      '<ul class="submenu">' + sub.map(itemCat).join("") + "</ul></li>";
  }
  function cabecalho(pagina) {
    var raizes = CATS.filter(function (c) { return !c.pai; });
    var atual = function (nomes) { return nomes.indexOf(pagina) >= 0 ? ' class="atual" aria-current="page"' : ""; };
    return '<a class="pular" href="#conteudo">' + t("pular") + "</a>" +
      "<header>" +
      '<a class="topo-marca" href="index.html" aria-label="' + SITE.nome + ' – ' + t("home") + '">' +
      '<img src="assets/img/logo.png" alt="" width="151" height="178">' +
      '<img class="marca-texto" src="assets/img/logo-texto.svg" alt="" width="200" height="64"></a>' +
      '<nav class="barra-menu" aria-label="Menu"><div class="container">' +
      '<button class="botao-menu" aria-label="' + t("abrirMenu") + '" aria-expanded="false">' + ICONES.menu + "</button>" +
      '<ul class="menu">' +
      '<li><a href="index.html"' + atual(["home"]) + ">" + t("home") + "</a></li>" +
      '<li class="tem-sub"><a href="produtos.html"' + atual(["produtos", "categoria", "produto"]) + ">" + t("produtos") + ICONES.seta + "</a>" +
      '<ul class="submenu">' + raizes.map(itemCat).join("") + "</ul></li>" +
      '<li><a href="sobre.html"' + atual(["sobre"]) + ">" + t("sobre") + "</a></li>" +
      '<li><a href="contato.html"' + atual(["contato"]) + ">" + t("contato") + "</a></li>" +
      "</ul>" +
      '<div class="acoes-topo">' +
      '<button class="abre-busca" aria-label="' + t("buscar") + '">' + ICONES.busca + "</button>" +
      '<button class="idioma" aria-label="' + t("outroIdioma") + '" title="' + t("outroIdioma") + '">' + t("siglaOutro") + "</button>" +
      '<a href="' + SITE.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICONES.instagram + "</a>" +
      "</div>" +
      '<form class="busca-topo" action="produtos.html" role="search">' +
      '<input type="search" name="q" placeholder="' + t("buscarProduto") + '" aria-label="' + t("buscarProduto") + '">' +
      '<button type="submit" class="botao botao-verde botao-pequeno">' + t("buscar") + "</button></form>" +
      "</div></nav></header>";
  }
  function campoEmpresa(rotulo, valor) {
    return "<li>" + rotulo + ": " + (valor ? esc(valor) : '<span class="pendente">' + t("aPreencher") + "</span>") + "</li>";
  }
  function rodape() {
    var e = SITE.empresa;
    return '<footer class="rodape"><div class="container"><div class="colunas">' +
      "<div>" +
      '<p class="marca-rodape">ARI-EL SEEDS</p><p>' + t("rodapeTexto") + "</p>" +
      '<a class="social" href="' + SITE.instagram + '" target="_blank" rel="noopener">' + ICONES.instagram + "<span>@ari_elseeds</span></a>" +
      "</div>" +
      "<nav><h2>" + t("navegue") + "</h2><ul>" +
      '<li><a href="produtos.html">' + t("produtos") + "</a></li>" +
      '<li><a href="sobre.html">' + t("sobre") + "</a></li>" +
      '<li><a href="contato.html">' + t("contato") + "</a></li>" +
      '<li><a href="termos-de-conformidade.html">' + t("termos") + "</a></li>" +
      '<li><a href="privacidade.html">' + t("privacidade") + "</a></li>" +
      "</ul></nav>" +
      "<div><h2>" + t("empresa") + "</h2><ul>" +
      campoEmpresa(t("razao"), e.razao) + campoEmpresa(t("cnpj"), e.cnpj) +
      campoEmpresa(t("renasem"), e.renasem) + campoEmpresa(t("endereco"), e.endereco) +
      (e.email ? '<li><a href="mailto:' + esc(e.email) + '">' + esc(e.email) + "</a></li>" : "") +
      "</ul></div>" +
      "</div>" +
      '<div class="legal"><span>© ' + new Date().getFullYear() + " " + SITE.nome + ". " + t("direitos") + "</span>" +
      '<a href="privacidade.html">' + t("privacidade") + "</a></div>" +
      "</div></footer>" +
      '<button class="voltar-topo" aria-label="' + t("voltarTopo") + '">' + ICONES.topo + "</button>";
  }
  function ligarCabecalho() {
    var botao = document.querySelector(".botao-menu");
    var menu = document.querySelector(".menu");
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", aberto);
    });
    menu.querySelectorAll(".tem-sub > a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (window.innerWidth > 921) return;
        var li = a.parentElement;
        if (!li.classList.contains("expandido")) { e.preventDefault(); li.classList.add("expandido"); }
      });
    });
    var busca = document.querySelector(".busca-topo");
    document.querySelector(".abre-busca").addEventListener("click", function () {
      busca.classList.toggle("aberta");
      if (busca.classList.contains("aberta")) busca.querySelector("input").focus();
    });
    document.querySelector(".idioma").addEventListener("click", function () {
      try { localStorage.setItem("idioma", LANG === "en" ? "pt" : "en"); } catch (e) { /* sem armazenamento */ }
      location.reload();
    });
    var topo = document.querySelector(".voltar-topo");
    window.addEventListener("scroll", function () { topo.classList.toggle("visivel", window.scrollY > 400); });
    topo.addEventListener("click", function () { window.scrollTo(0, 0); });
  }
  /* textos fixos das páginas HTML: <h1 data-i18n="chave">…</h1> */
  function traduzirFixos() {
    document.documentElement.lang = LANG === "en" ? "en" : "pt-BR";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
  }
  function analytics() {
    if (!SITE.analytics) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(SITE.analytics);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", SITE.analytics);
  }

  /* ---------- peças reaproveitadas ---------- */
  function cartaoProduto(p) {
    var c = cat(p.categoria);
    var ciclo = dado(p, "ciclo");
    return '<li class="cartao-produto"><a href="' + linkProd(p.slug) + '">' +
      '<img src="' + esc(p.imagens[0] || "") + '" alt="" loading="lazy" width="800" height="800">' +
      '<div class="corpo"><span class="cat">' + esc(nomeCat(c)) + "</span>" +
      "<h3>" + esc(p.nome) + "</h3>" +
      (ciclo ? '<span class="info">' + esc(t("ciclo")) + ": " + esc(ciclo) + "</span>" : "") +
      "</div></a></li>";
  }

  /* ---------- Home ---------- */
  function paginaHome(main) {
    titulo("");
    var regioes = 4;
    var numeros = main.querySelector(".numeros");
    if (numeros) {
      var raizes = CATS.filter(function (c) { return !c.pai; });
      numeros.innerHTML = "<div><b>" + PRODS.length + "</b><span>" + t("numVariedades") + "</span></div>" +
        "<div><b>" + raizes.length + "</b><span>" + t("numCulturas") + "</span></div>" +
        "<div><b>" + regioes + "</b><span>" + t("numRegioes") + "</span></div>";
    }
    var culturas = CATS.filter(function (c) { return !c.pai; }).map(function (c) {
      var lista = produtosDe(c.slug);
      var foto = lista.length ? lista[lista.length - 1].imagens[0] : "";
      return '<li><a href="' + linkCat(c.slug) + '"><img src="' + esc(foto) + '" alt="" loading="lazy" width="800" height="800">' +
        "<b>" + esc(nomeCat(c)) + "</b><small>" + plural(lista.length, t("variedade"), t("variedades")) + "</small></a></li>";
    }).join("");
    var destaques = SITE.destaques.length
      ? SITE.destaques.map(function (s) { return PRODS.find(function (p) { return p.slug === s; }); }).filter(Boolean)
      : PRODS.slice(-8).reverse();
    var dep = window.DEPOIMENTOS || [];
    var html =
      '<section class="secao"><div class="container">' +
      "<h2>" + t("culturasTitulo") + '</h2><p class="sub">' + t("culturasSub") + "</p>" +
      '<ul class="culturas">' + culturas + "</ul></div></section>" +
      '<section class="secao secao-creme"><div class="container">' +
      '<div class="cabeca-secao"><div><h2>' + t("destaquesTitulo") + '</h2><p class="sub">' + t("destaquesSub") + "</p></div>" +
      '<a class="botao botao-contorno" href="produtos.html">' + t("verTodos") + "</a></div>" +
      '<ul class="grade">' + destaques.map(cartaoProduto).join("") + "</ul></div></section>" +
      (dep.length ? '<section class="secao"><div class="container"><h2>' + t("depoimentosTitulo") + '</h2><p class="sub">' + t("depoimentosSub") + "</p>" +
        '<div class="depoimentos">' + dep.map(function (d) {
          var p = d.produto ? PRODS.find(function (x) { return x.slug === d.produto; }) : null;
          return '<figure class="depoimento"><blockquote>“' + esc(d.texto) + "”</blockquote><figcaption><b>" + esc(d.nome) + "</b>" +
            (d.local ? " · " + esc(d.local) : "") + (p ? ' · <a href="' + linkProd(p.slug) + '">' + esc(p.nome) + "</a>" : "") + "</figcaption></figure>";
        }).join("") + "</div></div></section>" : "") +
      '<section class="secao"><div class="container"><div class="chamada"><div><h2>' + t("chamadaTitulo") + "</h2><p>" + t("chamadaTexto") + "</p></div>" +
      '<a class="botao botao-principal" href="contato.html">' + t("falarConsultor") + "</a></div></div></section>";
    main.insertAdjacentHTML("beforeend", html);
  }

  /* ---------- Catálogo (Produtos e Categoria) ---------- */
  function catalogo(main, opcoes) {
    var preset = opcoes.cultura || "";
    var base = preset ? produtosDe(preset) : PRODS;
    var estado = {
      q: param("q"), c: preset ? "" : param("c"), ciclo: param("ciclo"),
      ano: param("ano") === "1", tol: param("tol") ? param("tol").split(",") : [], ordem: "nome"
    };
    /* códigos de tolerância presentes em 2 ou mais variedades */
    var contagem = {}, descricoes = {}, rotulos = {};
    base.forEach(function (p) {
      var m = tolDe(p);
      Object.keys(m).forEach(function (k) {
        contagem[k] = (contagem[k] || 0) + 1;
        if (!descricoes[k] && m[k].descricao) descricoes[k] = m[k].descricao;
        if (!rotulos[k]) rotulos[k] = rotuloTol(m[k].codigo);
      });
    });
    var codigos = Object.keys(contagem).filter(function (k) { return contagem[k] >= 2; })
      .sort(function (a, b) { return contagem[b] - contagem[a] || a.localeCompare(b); });
    var raizes = CATS.filter(function (c) { return !c.pai; });
    var opcoesCultura = '<option value="">' + t("todas") + "</option>" + raizes.map(function (c) {
      return '<option value="' + c.slug + '">' + esc(nomeCat(c)) + "</option>" +
        filhas(c.slug).map(function (f) { return '<option value="' + f.slug + '">&nbsp;&nbsp;' + esc(nomeCat(f)) + "</option>"; }).join("");
    }).join("");

    main.querySelector(".alvo-catalogo").innerHTML =
      '<button class="botao botao-contorno botao-pequeno abre-filtros" aria-expanded="false">' + ICONES.filtro + t("mostrarFiltros") + "</button>" +
      '<div class="catalogo">' +
      '<aside class="filtros" aria-label="' + t("filtros") + '"><h2>' + t("filtros") + "</h2>" +
      '<fieldset><label class="rotulo" for="f-q">' + t("buscaNome") + '</label><input id="f-q" type="search" value="' + esc(estado.q) + '"></fieldset>' +
      (preset ? "" : '<fieldset><label class="rotulo" for="f-c">' + t("cultura") + '</label><select id="f-c">' + opcoesCultura + "</select></fieldset>") +
      '<fieldset><legend>' + t("ciclo") + "</legend>" +
      ["", "ate60", "61a90", "mais90"].map(function (v) {
        var rot = { "": t("qualquer"), ate60: t("ate60"), "61a90": t("de61a90"), mais90: t("mais90") }[v];
        return '<label class="opcao"><input type="radio" name="f-ciclo" value="' + v + '"' + (estado.ciclo === v ? " checked" : "") + "> " + rot + "</label>";
      }).join("") + "</fieldset>" +
      '<fieldset><legend>' + t("epoca") + '</legend><label class="opcao"><input type="checkbox" id="f-ano"' + (estado.ano ? " checked" : "") + "> " + t("anoTodo") + "</label></fieldset>" +
      (codigos.length ? '<fieldset><legend>' + t("tolerancia") + '</legend><div class="chips">' + codigos.map(function (k) {
        return '<button type="button" class="chip" data-tol="' + esc(k) + '" aria-pressed="' + (estado.tol.indexOf(k) >= 0) + '" title="' + esc(descricoes[k] || k) + '">' + esc(rotulos[k] || k) + "</button>";
      }).join("") + "</div></fieldset>" : "") +
      '<button type="button" class="limpar">' + t("limpar") + "</button>" +
      "</aside>" +
      '<div><div class="barra-resultados"><span class="contagem" aria-live="polite"></span>' +
      '<label>' + t("ordenar") + ' <select class="ordem"><option value="nome">' + t("alfabetica") + '</option><option value="recentes">' + t("recentes") + "</option></select></label></div>" +
      '<ul class="grade"></ul></div></div>';

    var alvo = main.querySelector(".alvo-catalogo");
    var selC = alvo.querySelector("#f-c");
    if (selC) selC.value = estado.c;

    function filtrar() {
      var lista = estado.c ? produtosDe(estado.c) : base;
      if (estado.q) {
        var termo = semAcento(estado.q);
        lista = lista.filter(function (p) {
          var f = p.ficha;
          var texto = [p.nome, nomeCat(cat(p.categoria)), p.tags.join(" "), f.caracteristicas.join(" "),
            f.dados.map(function (d) { return d.valor; }).join(" ")].join(" ");
          return semAcento(texto).indexOf(termo) >= 0;
        });
      }
      if (estado.ciclo) {
        lista = lista.filter(function (p) {
          var d = cicloDias(p);
          if (d == null) return false;
          return estado.ciclo === "ate60" ? d <= 60 : estado.ciclo === "61a90" ? d > 60 && d <= 90 : d > 90;
        });
      }
      if (estado.ano) lista = lista.filter(anoTodo);
      if (estado.tol.length) {
        lista = lista.filter(function (p) { var m = tolDe(p); return estado.tol.every(function (k) { return m[k]; }); });
      }
      lista = lista.slice();
      if (estado.ordem === "recentes") lista.sort(function (a, b) { return PRODS.indexOf(b) - PRODS.indexOf(a); });
      else lista.sort(porNome);
      alvo.querySelector(".contagem").textContent = plural(lista.length, t("resultado"), t("resultados"));
      alvo.querySelector(".grade").innerHTML = lista.length ? lista.map(cartaoProduto).join("") :
        '<li class="vazio" style="grid-column:1/-1">' + t("nenhum") + "</li>";
      /* guarda os filtros no endereço, para poder compartilhar o link */
      var u = new URLSearchParams();
      if (preset) u.set("c", preset); else if (estado.c) u.set("c", estado.c);
      if (estado.q) u.set("q", estado.q);
      if (estado.ciclo) u.set("ciclo", estado.ciclo);
      if (estado.ano) u.set("ano", "1");
      if (estado.tol.length) u.set("tol", estado.tol.join(","));
      history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : ""));
    }
    alvo.querySelector("#f-q").addEventListener("input", function (e) { estado.q = e.target.value.trim(); filtrar(); });
    if (selC) selC.addEventListener("change", function () { estado.c = selC.value; filtrar(); });
    alvo.querySelectorAll('input[name="f-ciclo"]').forEach(function (r) { r.addEventListener("change", function () { estado.ciclo = r.value; filtrar(); }); });
    alvo.querySelector("#f-ano").addEventListener("change", function (e) { estado.ano = e.target.checked; filtrar(); });
    alvo.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.tol, i = estado.tol.indexOf(k);
        if (i >= 0) estado.tol.splice(i, 1); else estado.tol.push(k);
        b.setAttribute("aria-pressed", i < 0);
        filtrar();
      });
    });
    alvo.querySelector(".ordem").addEventListener("change", function (e) { estado.ordem = e.target.value; filtrar(); });
    alvo.querySelector(".limpar").addEventListener("click", function () {
      estado = { q: "", c: "", ciclo: "", ano: false, tol: [], ordem: estado.ordem };
      alvo.querySelector("#f-q").value = "";
      if (selC) selC.value = "";
      alvo.querySelector('input[name="f-ciclo"][value=""]').checked = true;
      alvo.querySelector("#f-ano").checked = false;
      alvo.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      filtrar();
    });
    var abre = alvo.querySelector(".abre-filtros"), painel = alvo.querySelector(".filtros");
    abre.addEventListener("click", function () { abre.setAttribute("aria-expanded", painel.classList.toggle("aberta")); });
    filtrar();
  }

  function tabelaComparar(lista) {
    var comTol = lista.filter(function (p) { return Object.keys(tolDe(p)).length; }).sort(porNome);
    if (comTol.length < 2) return "";
    var desc = {}, usados = {}, rot = {};
    comTol.forEach(function (p) {
      var m = tolDe(p);
      Object.keys(m).forEach(function (k) {
        usados[k] = (usados[k] || 0) + 1;
        if (!desc[k] && m[k].descricao) desc[k] = m[k].descricao;
        if (!rot[k]) rot[k] = rotuloTol(m[k].codigo);
      });
    });
    var cols = Object.keys(usados).sort(function (a, b) { return usados[b] - usados[a] || a.localeCompare(b); });
    return '<section class="comparar"><h2>' + t("compararTitulo") + '</h2><p class="intro">' + t("compararSub") + "</p>" +
      "<table><thead><tr><th>" + t("variedadeCol") + "</th>" + cols.map(function (k) {
        return '<th><abbr title="' + esc(desc[k] || k) + '">' + esc(rot[k] || k) + "</abbr></th>";
      }).join("") + "</tr></thead><tbody>" + comTol.map(function (p) {
        var m = tolDe(p);
        return '<tr><th><a href="' + linkProd(p.slug) + '">' + esc(p.nome) + "</a></th>" + cols.map(function (k) {
          if (!m[k]) return '<td aria-label="não">–</td>';
          var n = m[k].nivel ? (/alta/i.test(m[k].nivel) ? "HR" : "IR") : "✓";
          return '<td class="sim" title="' + esc(m[k].nivel || m[k].descricao || "") + '">' + n + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></section>";
  }

  /* ---------- Ficha do produto ---------- */
  function paginaProduto(main) {
    var p = PRODS.find(function (x) { return x.slug === param("p"); });
    if (!p) {
      main.innerHTML = '<div class="container pagina"><h1 class="titulo-pagina">' + t("naoEncontrado") + '</h1><p><a class="botao botao-verde" href="produtos.html">' + t("verTodos") + "</a></p></div>";
      return;
    }
    var f = p.ficha, c = cat(p.categoria) || { nome: "", slug: "" };
    var pai = c.pai ? cat(c.pai) : null;
    titulo(p.nome, p.nome + ": " + (f.caracteristicas[0] || "") + ". " + t("ficha") + " – " + SITE.nome + ".");
    var mesmos = PRODS.filter(function (x) { return x !== p && raiz(x.categoria) === raiz(p.categoria); });
    var outros = PRODS.filter(function (x) { return x !== p && raiz(x.categoria) !== raiz(p.categoria); }).reverse();
    var rel = mesmos.concat(outros).slice(0, 4);
    var orcamento = SITE.whatsapp
      ? '<a class="botao botao-principal" target="_blank" rel="noopener" href="https://wa.me/' + esc(SITE.whatsapp) + "?text=" + encodeURIComponent(t("msgWhats") + p.nome + ".") + '">' + ICONES.whats + t("pedirWhats") + "</a>"
      : '<a class="botao botao-principal" href="contato.html?produto=' + encodeURIComponent(p.slug) + '">' + ICONES.whats + t("pedirOrcamento") + "</a>";
    var nivelHtml = function (n) {
      if (!n) return "";
      var alta = /alta/i.test(n);
      return '<span class="nivel' + (alta ? " alta" : "") + '">' + (alta ? t("alta") : t("intermediaria")) + "</span>";
    };
    var temNivel = f.tolerancias.some(function (x) { return x.nivel; });
    main.innerHTML = '<div class="container pagina">' +
      '<div class="cabecalho-pdf"><img src="assets/img/logo.png" alt="' + SITE.nome + '"><span>' + t("ficha") + " · " + t("geradoEm") + " " + new Date().toLocaleDateString(LANG === "en" ? "en-US" : "pt-BR") + "</span></div>" +
      '<nav class="migalhas"><a href="index.html">' + t("home") + '</a> / <a href="produtos.html">' + t("produtos") + "</a> / " +
      (pai ? '<a href="' + linkCat(pai.slug) + '">' + esc(nomeCat(pai)) + "</a> / " : "") +
      '<a href="' + linkCat(c.slug) + '">' + esc(nomeCat(c)) + "</a></nav>" +
      '<div class="produto">' +
      '<div class="galeria"><img class="principal" src="' + esc(p.imagens[0] || "") + '" alt="' + esc(p.nome) + '" width="800" height="800">' +
      (p.imagens.length > 1 ? '<div class="miniaturas">' + p.imagens.map(function (src, i) {
        return '<button class="' + (i ? "" : "ativa") + '" data-src="' + esc(src) + '"><img src="' + esc(src) + '" alt="' + t("foto") + " " + (i + 1) + '"></button>';
      }).join("") + "</div>" : "") + "</div>" +
      '<div class="resumo">' +
      '<a class="cat-topo" href="' + linkCat(c.slug) + '">' + esc(nomeCat(c)) + "</a>" +
      "<h1>" + esc(p.nome) + "</h1>" +
      (t("avisoIdioma") ? '<p class="aviso-idioma">' + t("avisoIdioma") + "</p>" : "") +
      (f.caracteristicas.length ? "<h2>" + t("caracteristicas") + '</h2><ul class="caracteristicas">' +
        f.caracteristicas.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (f.dados.length ? "<h2>" + t("dadosTecnicos") + '</h2><table class="tabela"><tbody>' +
        f.dados.map(function (d) { return "<tr><th scope=\"row\">" + esc(d.rotulo) + "</th><td>" + esc(d.valor) + "</td></tr>"; }).join("") + "</tbody></table>" : "") +
      (f.tolerancias.length ? "<h2>" + t("tolerancias") + '</h2><table class="tabela tabela-tol"><thead><tr><th>' + t("codigo") + "</th><th>" + t("doenca") + "</th>" +
        (temNivel ? "<th>" + t("nivel") + "</th>" : "") + "</tr></thead><tbody>" +
        f.tolerancias.map(function (x) {
          return "<tr><td>" + esc(x.codigo || "–") + "</td><td>" + esc(x.descricao || "") + "</td>" + (temNivel ? "<td>" + nivelHtml(x.nivel) + "</td>" : "") + "</tr>";
        }).join("") + "</tbody></table>" : "") +
      f.observacoes.map(function (o) { return '<p class="aviso">' + esc(o) + "</p>"; }).join("") +
      '<div class="acoes-ficha">' + orcamento +
      '<button class="botao botao-contorno imprimir">' + ICONES.pdf + t("baixarPdf") + "</button></div>" +
      '<p class="meta">' + t("categoria") + ': <a href="' + linkCat(c.slug) + '">' + esc(nomeCat(c)) + "</a></p>" +
      "</div></div>" +
      (rel.length ? '<section class="relacionados"><h2>' + t("relacionados") + '</h2><ul class="grade">' + rel.map(cartaoProduto).join("") + "</ul></section>" : "") +
      "</div>";
    main.querySelectorAll(".miniaturas button").forEach(function (b) {
      b.addEventListener("click", function () {
        main.querySelector(".principal").src = b.dataset.src;
        main.querySelectorAll(".miniaturas button").forEach(function (x) { x.classList.toggle("ativa", x === b); });
      });
    });
    main.querySelector(".imprimir").addEventListener("click", function () { window.print(); });
  }

  /* ---------- páginas ---------- */
  var PAGINAS = {
    home: paginaHome,

    produtos: function (main) {
      titulo(t("produtos"), t("catalogoIntro"));
      main.innerHTML = '<div class="container pagina"><h1 class="titulo-pagina">' + t("catalogo") + '</h1><p class="intro">' + t("catalogoIntro") + '</p><div class="alvo-catalogo"></div></div>';
      catalogo(main, {});
    },

    categoria: function (main) {
      var c = cat(param("c"));
      if (!c) {
        main.innerHTML = '<div class="container pagina"><h1 class="titulo-pagina">' + t("catNaoEncontrada") + '</h1><p><a class="botao botao-verde" href="produtos.html">' + t("verTodos") + "</a></p></div>";
        return;
      }
      var pai = c.pai ? cat(c.pai) : null;
      var n = produtosDe(c.slug).length;
      titulo(nomeCat(c), nomeCat(c) + ": " + plural(n, t("variedade"), t("variedades")) + " – " + SITE.nome + ".");
      main.innerHTML = '<div class="container pagina">' +
        '<nav class="migalhas"><a href="index.html">' + t("home") + '</a> / <a href="produtos.html">' + t("produtos") + "</a> / " +
        (pai ? '<a href="' + linkCat(pai.slug) + '">' + esc(nomeCat(pai)) + "</a> / " : "") + esc(nomeCat(c)) + "</nav>" +
        '<h1 class="titulo-pagina">' + esc(nomeCat(c)) + "</h1>" +
        '<p class="intro">' + plural(n, t("variedade"), t("variedades")) + ".</p>" +
        '<div class="alvo-catalogo"></div>' + tabelaComparar(produtosDe(c.slug)) + "</div>";
      catalogo(main, { cultura: c.slug });
    },

    produto: paginaProduto,

    contato: function (main) {
      titulo(t("contato"), t("contatoIntro"));
      var p = PRODS.find(function (x) { return x.slug === param("produto"); });
      var texto = p ? t("msgWhats") + p.nome + "." : "";
      main.innerHTML = '<div class="container pagina">' +
        '<h1 class="titulo-pagina">' + t("contatoTitulo") + '</h1><p class="intro">' + t("contatoIntro") + "</p>" +
        (p ? '<p class="aviso"><b>' + t("orcamentoDe") + esc(p.nome) + "</b><br>" + t("orcamentoDica") + "</p><br>" : "") +
        '<div class="contatos">' + (window.CONTATOS || []).map(function (c) {
          var whats = c.whatsapp ? c.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : "") : "tel:" + c.telefone.replace(/[^\d+]/g, "");
          return '<div class="cartao">' +
            '<p class="nome">' + esc(c.nome) + "</p>" +
            '<p class="cargo">' + esc(c.cargo) + "</p>" +
            '<a class="email" href="mailto:' + esc(c.email) + (p ? "?subject=" + encodeURIComponent(t("orcamentoDe") + p.nome) : "") + '">' + esc(c.email) + "</a>" +
            '<a class="fone" href="' + esc(whats) + '" target="_blank" rel="noopener">' + esc(c.telefone) + "</a>" +
            (c.regiao ? '<p class="regiao">' + esc(c.regiao) + "</p>" : "") +
            "</div>";
        }).join("") + "</div></div>";
    },

    texto: function (main) {
      var h = main.querySelector("h1");
      titulo(h ? h.textContent : "");
    }
  };

  /* ---------- início ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var pagina = document.body.dataset.pagina;
    var antes = document.getElementById("cabecalho");
    var depois = document.getElementById("rodape");
    if (antes) antes.outerHTML = cabecalho(pagina);
    if (depois) depois.outerHTML = rodape();
    traduzirFixos();
    ligarCabecalho();
    analytics();
    var main = document.querySelector("main");
    if (PAGINAS[pagina]) PAGINAS[pagina](main);
  });
})();
