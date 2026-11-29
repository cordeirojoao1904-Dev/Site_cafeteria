/* =====================================================================
   app.js · LÊ o config.js e MONTA a página.
   Normalmente você NÃO precisa editar este arquivo.
   ===================================================================== */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* Destaca em amarelo qualquer trecho [entre colchetes] (aviso de pendência) */
const tag = s => esc(s).replace(/\[[^\]]+\]/g, '<span class="tag">$&</span>');
/* Busca um valor no CONFIG a partir de um caminho como "textos.hero.subtitulo" */
const get = path => path.split(".").reduce((o, k) => (o == null ? o : o[k]), CONFIG);

/* ---------- COMPONENTES ---------- */
function Foto(arquivo, descricao, aviso, posicao, prioridade) {
  return arquivo
    ? `<img src="${esc(arquivo)}" alt="${esc(descricao || "")}" ${prioridade ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${posicao ? ` style="object-position:${esc(posicao)}"` : ""}>`
    : esc(aviso);
}
function ItemCardapio(it) {
  return `<li><div class="n"><strong>${tag(it.nome)}</strong><span>${tag(it.descricao)}</span></div><div class="p">${tag(it.preco)}</div></li>`;
}
function LinhaHorario(r) {
  return `<li><span>${esc(r[0])}</span><strong>${tag(r[1])}</strong></li>`;
}

/* ---------- TEXTOS ---------- */
$$("[data-txt]").forEach(el => {
  const v = get(el.dataset.txt);
  if (v != null) el.innerHTML = tag(v);
});
document.title = CONFIG.restaurante.nome + " · Restaurante em Moreno-PE";
$('meta[name="description"]').content = CONFIG.restaurante.descricaoGoogle;
$("#yr").textContent = new Date().getFullYear();

/* ---------- IMAGENS ---------- */
const IMG = CONFIG.imagens;
if (IMG.hero) {
  const ph = $(".hero .ph");
  ph.classList.add("has-img");
  ph.innerHTML = Foto(IMG.hero, IMG.descricaoHero, "", IMG.posicaoHero, true);
}
if (IMG.heroFundo) {
  const h = $(".hero");
  h.classList.add("has-img");
  h.style.backgroundImage = `linear-gradient(rgba(14,28,20,${IMG.escurecimentoHero}),rgba(14,28,20,${IMG.escurecimentoHero})),url("${IMG.heroFundo}")`;
}
if (IMG.fundoExperiencia) {
  const e = $(".exp");
  e.classList.add("has-img");
  e.style.backgroundImage = `linear-gradient(rgba(31,58,43,${IMG.escurecimentoExperiencia}),rgba(31,58,43,${IMG.escurecimentoExperiencia})),url("${IMG.fundoExperiencia}")`;
}
const sobre = $("#fotoSobre");
sobre.innerHTML = Foto(IMG.sobre, IMG.descricaoSobre, "[FOTO: fachada ou ambiente interno]", IMG.posicaoSobre);
if (IMG.sobre) sobre.classList.add("has-img");

$("#gallery").innerHTML = IMG.galeria
  .map((f, i) => `<div class="photo${f.arquivo ? " has-img" : ""}">${Foto(f.arquivo, f.descricao, "[FOTO " + (i + 1) + "]", f.posicao)}</div>`)
  .join("");

/* ---------- CARDÁPIO ---------- */
function mostrarCategoria(i) {
  const cat = CONFIG.cardapio[i];
  const corpo = $("#menuBody"), foto = $("#catPhoto");
  corpo.classList.toggle("no-photo", !cat.foto);
  foto.innerHTML = cat.foto ? `<img src="${esc(cat.foto)}" alt="${esc(cat.descricaoFoto || "")}" decoding="async">` : "";
  $("#items").innerHTML = cat.itens.map(ItemCardapio).join("");
  $$("#tabs button").forEach((b, j) => b.setAttribute("aria-selected", i === j));
}
$("#tabs").innerHTML = CONFIG.cardapio.map((c, i) => `<button role="tab" data-i="${i}">${esc(c.categoria)}</button>`).join("");
$("#tabs").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) mostrarCategoria(+b.dataset.i);
});
mostrarCategoria(0);

/* ---------- HORÁRIOS ---------- */
$("#horCafe").innerHTML = CONFIG.refeicoes.cafeDaManha.horarios.map(LinhaHorario).join("");
$("#horAlmoco").innerHTML = CONFIG.refeicoes.almoco.horarios.map(LinhaHorario).join("");

/* ---------- CONTATOS, MAPA E REDES ---------- */
const C = CONFIG.contato, R = CONFIG.redes;
$("#wa").href = "https://wa.me/" + C.whatsappNumero + "?text=" + encodeURIComponent(C.mensagemWhatsapp);
$("#telLink").href = "tel:+" + C.telefoneNumero;
$("#mapBtn").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.buscaNoMapa);
if (C.mapaIncorporado) {
  $(".map").innerHTML = `<iframe src="${esc(C.mapaIncorporado)}" title="Mapa" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`;
}

$("#instaUser").textContent = R.instagram.usuario;
$("#instaBtn").href = R.instagram.url;
$("#tiles").innerHTML = IMG.instagram
  .map((p, i) => `<a class="${p.arquivo ? "has-img" : ""}" href="${esc(p.link || R.instagram.url)}" target="_blank" rel="noopener" aria-label="Ver no Instagram">${Foto(p.arquivo, p.descricao || "Publicação do Instagram", "[POST " + (i + 1) + "]")}</a>`)
  .join("");

const nomesRedes = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" };
$("#social").innerHTML = Object.keys(nomesRedes)
  .filter(k => R[k] && R[k].url)
  .map(k => `<a href="${esc(R[k].url)}" target="_blank" rel="noopener">${nomesRedes[k]}</a>`)
  .concat([`<a href="tel:+${esc(C.telefoneNumero)}">${esc(C.telefoneExibido)}</a>`])
  .join("");

/* ---------- COMPORTAMENTO (menu, rolagem, animações) ---------- */
const hdr = $("header");
const aoRolar = () => hdr.classList.toggle("solid", scrollY > 50);
addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

const burger = $(".burger");
burger.addEventListener("click", () => {
  const aberto = document.body.classList.toggle("open");
  burger.setAttribute("aria-expanded", aberto);
});
$$(".menu a").forEach(a => a.addEventListener("click", () => {
  document.body.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}));

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
$$(".reveal").forEach(el => io.observe(el));
