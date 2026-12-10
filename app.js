/* Portfólio Online — portfólio de Victor Nascimento Barbosa em forma de sistema operacional retrô.
   Sem framework: um gerenciador de janelas pequeno + os "apps" (Projetos, Paint, etc). */
(async () => {
'use strict';

/* ================= DADOS (edite aqui) ================= */

// Cada pasta de projeto: dir = pasta em assets/projetos, n = quantidade de imagens (01.webp, 02.webp...)
// tag/desc = texto de cabeçalho que aparece ao abrir a pasta.
// logo = arquivo em assets/logos: vira o ícone da pasta e liga a marca às peças em Marcas Atendidas.
const PROJECTS = [
  { dir: 'prefeitura-santana', logo: 'prefeitura-santana', n: 412, name: 'Prefeitura de Santana', tag: 'Institucional · 2025–2026', desc: 'Social media da Prefeitura de Santana (BA), pela Bereguedê Publicidade: carrosséis, tabelas de campeonato, campanhas de datas, feed e stories.' },
  { dir: 'prefeitura-canudos', logo: 'prefeitura-canudos', n: 17, name: 'Prefeitura de Canudos', tag: 'Institucional · Jul 2025', desc: 'Social media e comunicação institucional da Prefeitura de Canudos (BA), pela Bereguedê Publicidade.' },
  { dir: 'prefeitura-ribeira-do-amparo', logo: 'prefeitura-ribeira-do-amparo', n: 8, name: 'Prefeitura de Ribeira do Amparo', tag: 'Institucional · Jul 2025', desc: 'Social media da Prefeitura de Ribeira do Amparo (BA), pela Bereguedê Publicidade.' },
  { dir: 'alpha-bull', logo: 'alpha-bull', n: 72, name: 'Alpha Bull', tag: 'Social Media', desc: 'Peças de campanha e social media para a marca, pela La’pomme.' },
  { dir: 'alpha-shopping', logo: 'alpha-shopping', n: 76, name: 'Alpha Shopping', tag: 'Social Media', desc: 'Social media e campanhas para o shopping e seus parceiros, pela La’pomme.' },
  { dir: 'isso-e-coisa-de-mae', logo: 'alpha-shopping', n: 6, name: 'Isso é Coisa de Mãe', tag: 'Campanha · Alpha Shopping', desc: 'Campanha sazonal para o Alpha Shopping.' },
  { dir: 'silvana-giovanelli', logo: 'silvana-giovanelli', n: 33, name: 'Silvana Giovanelli', tag: 'Identidade Visual · Social Media', desc: 'Identidade visual e social media.' },
  { dir: 'fse-festival-da-cidade', logo: 'feira-da-se', n: 18, name: 'Feira da Sé + Festival da Cidade', tag: 'Eventos · Social Media', desc: 'Comunicação e social media para a Feira da Sé e o Festival da Cidade, pelo Instituto ACM.' },
  { dir: 'fse-edicao-especial-sao-joao', logo: 'feira-da-se', n: 45, name: 'Feira da Sé — São João', tag: 'Eventos · Campanha', desc: 'Edição especial de São João da Feira da Sé, pelo Instituto ACM.' },
  { dir: 'feira-da-se-jul-2022', logo: 'feira-da-se', n: 14, name: 'Feira da Sé — Julho 2022', tag: 'Eventos · Social Media · Jul 2022', desc: 'Feed, stories e peças da Feira da Sé, pelo Instituto ACM.' },
  { dir: 'jovem-pan', logo: 'jovem-pan', n: 19, name: 'Jovem Pan', tag: 'Social Media', desc: 'Social media e programação para a rádio, pelo Instituto ACM.' },
  { dir: 'globo-fm', logo: 'gfm-90-1', n: 28, name: 'GFM 90.1', tag: 'Social Media · Rádio', desc: 'Social media para a rádio GFM 90.1, pelo Instituto ACM.' },
  { dir: 'festival-eta-e-o-tchan-30-anos', logo: 'festival-eta-tochar-30', n: 23, name: 'Festival ETA — É o Tchan 30 Anos', tag: 'Eventos', desc: 'Peças de divulgação do festival.' },
  { dir: 'festival-eta-parangole', n: 25, name: 'Festival ETA — Parangolé', tag: 'Eventos', desc: 'Peças de divulgação do festival.' },
  { dir: 'reveillon-miami-2023', logo: 'reveillon-miami-2023', n: 41, name: 'Réveillon Miami 2023', tag: 'Eventos', desc: 'Comunicação do Réveillon Miami 2023.' },
  { dir: 'planeta-band', n: 62, name: 'Planeta Band', tag: 'Social Media', desc: 'Peças de social media.' },
  { dir: 'yba-do-quintal', logo: 'yba', n: 62, name: 'Ybá do Quintal', tag: 'Social Media', desc: 'Peças de social media.' },
  { dir: 'escola-tempo-de-crianca', n: 42, name: 'Escola Tempo de Criança', tag: 'Social Media', desc: 'Campanhas e social media para a escola.' },
  { dir: 'colegio-bunny', logo: 'bunny', n: 16, name: 'Colégio Bunny', tag: 'Social Media · Educação', desc: 'Campanhas e social media para a escola.' },
  { dir: 'oca', n: 187, name: 'OCA', tag: 'Social Media · Restaurante', desc: 'Peças de social media para o restaurante.' },
  { dir: 'unisol', n: 101, name: 'UNISOL Bahia', tag: 'Social Media · Institucional', desc: 'Datas comemorativas, social media e peças institucionais para a UNISOL Bahia.' },
  { dir: 'doc2doctor', n: 18, name: 'Doc2Doctor', tag: 'Social Media · Saúde', desc: 'Peças de social media.' },
  { dir: 'nitro-imob', logo: 'nitro-imob', n: 7, name: 'Nitro Imob', tag: 'Social Media · Imobiliário', desc: 'Peças para o mercado imobiliário, pela Nitro Company.' },
  { dir: 'rabit', logo: 'rabit', n: 11, name: 'Rabit', tag: 'Social Media · App', desc: 'Cards para o app Rabit.' },
  { dir: 'social-media-e-email-mkt', logo: 'carna-valito', n: 7, name: 'Carnavalito: Social Media & E-mail', tag: 'Social Media · E-mail', desc: 'Peças de social media e e-mail marketing, pela Inovamídia.' },
  { dir: 'produtos', n: 5, name: 'Produtos', tag: 'Produto', desc: 'Peças de divulgação de produtos.' },
  { dir: 'diversos', n: 2, name: 'Diversos', tag: 'Diversos', desc: 'Outros trabalhos.' }
];

const LOGOS = [
  ['Festival ETA — É o Tchan 30 Anos', 'festival-eta-tochar-30'], ['GFM 90.1', 'gfm-90-1'], ['Ginga Entretenimento', 'ginga-entretenimento'],
  ['Itaipava Arena Fonte Nova', 'itaipava-arena-fonte-nova'], ['Jilson Cardoso', 'jilsoncardoso'], ['Jovem Pan', 'jovem-pan'],
  ['Nitro Imob', 'nitro-imob'], ['Prefeitura de Canudos', 'prefeitura-canudos'], ['Prefeitura de Ribeira do Amparo', 'prefeitura-ribeira-do-amparo'],
  ['Prefeitura de Santana', 'prefeitura-santana'], ['Rabit', 'rabit'], ['Réveillon Miami 2023', 'reveillon-miami-2023'],
  ['Ricardo Maia Deputado Federal', 'ricardo-maia-deputado-federal'], ['Silvana Giovanelli', 'silvana-giovanelli'], ['Ybá', 'yba'],
  ['Alpha Bull', 'alpha-bull'], ['Alpha Shopping', 'alpha-shopping'], ['Black Pepper Hamburgueria', 'black-pepper-hamburgueria'],
  ['Bunny', 'bunny'], ['Carnavalito', 'carna-valito'], ['Feira da Sé', 'feira-da-se']
];

const SKILLS = [
  ['Direção de Arte & Criativa', 'direcao', 'Conceito, linguagem visual e coesão de campanhas em todos os canais: redes sociais, mídia exterior (outdoor, busdoor), impressos, eventos e marketing político.'],
  ['Branding & Identidade Visual', 'branding', 'Marcas completas, logotipos, manuais de identidade e embalagens/rótulos para PDV, com a marca aplicada no site, nas redes e na fachada.'],
  ['Social Media & Conteúdo', 'social', 'Feed, carrossel, stories e reels com calendário editorial. Em 2026: 286 peças em 4 meses para gestão pública e plano de 156 posts/ano para a indústria. Criativos para Meta Ads com UTM para medir leads.'],
  ['Sites & Design Digital', 'uxui', 'Sites e landing pages rápidos e responsivos, do wireframe ao ar. Exemplo: site levado de nota 39 para 92 no Lighthouse mobile, de 6,5 MB para 405 KB.'],
  ['Audiovisual & Edição de Vídeo', 'video', 'Roteiro e edição de vídeos para campanhas, reels e anúncios, inclusive reels feitos a partir de cenas 3D.'],
  ['Design com IA & Desenvolvimento', 'ia', 'Imagem, vídeo e 3D com IA, e sites e ferramentas criados com agentes de código (Claude Code, Codex, Antigravity), do conceito ao deploy.']
];
const TOOLS = [
  ['Design e UI', ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Figma', 'Canva']],
  ['Vídeo e 3D', ['Adobe Premiere', 'CapCut', 'Blender']],
  ['Inteligência Artificial', ['Claude e Claude Code', 'ChatGPT e Codex', 'Gemini e Antigravity', 'Google Flow (Nano Banana)', 'Hunyuan3D', 'Magnific', 'Perplexity']],
  ['Gestão e Publicação', ['Meta Business Suite', 'Trello', 'ClickUp']],
  ['Código e Dados', ['HTML, CSS e JavaScript', 'Python', 'SQL', 'Git', 'Godot']]
];
const JOBS = [
  ['Designer Gráfico e Social Media', 'Bereguedê Publicidade (Salvador / Remoto) — Prefeituras de Santana, Cansanção, Canudos e Ribeira do Amparo, Dep. Ricardo Maia, Jilson Cardoso', '2025 - Atual'],
  ['Designer Gráfico e Social Media', 'Fortline Nordeste (GRPK) (Salvador)', '2023 - Atual'],
  ['Designer (site e social media)', 'Somar Plaza — centro comercial (Lauro de Freitas)', 'Set - Dez 2026'],
  ['Designer Gráfico', 'Locomotiva Marketing Digital (Salvador / Remoto) — Veracel, GPS Brasil, Áurea Estética e outras 20+ marcas', 'Jan - Set 2026'],
  ['Web Designer Freelancer', 'Clínica AFAC (Remoto)', '2020 - Atual'],
  ['Designer Gráfico Freelancer', 'Agências e institutos (Salvador / Remoto) — Instituto ACM (Rede Bahia/Globo), Inovamídia, F3BRIC (Creative 360º), Nitro Company e UNISOL Bahia', '2020 - Atual'],
  ['Diretor de Arte', 'La’pomme Creative Agency (Remoto)', '2024'],
  ['Assistente de Marketing', 'Grupo Ramiro Campelo — Lojas Guaibim (Salvador)', '2024'],
  ['Designer Gráfico (Estagiário)', 'Viva Oca (Salvador)', '2020 - 2021']
];
const EDU = [
  ['Especialização em UX/UI', 'EBAC (Escola Britânica de Artes Criativas e Tecnologia)', 'Em andamento'],
  ['Bacharelado em Design Gráfico', 'Universidade Salvador (UNIFACS)', '2019 – 2023']
];
// currículo em PDF (gerado por curriculo-ascii/build.py)
const CV_PDF = 'assets/curriculo/Victor-Nascimento-Barbosa-Curriculo.pdf';
// e-mail e telefone montados em tempo de execução (também estão no JSON-LD e no simples.html, de propósito: SEO)
const rev = s => s.split('').reverse().join('');
const getEm = () => [rev('rotciv'), rev('otnemicsan'), rev('asobrab')].join('.') + String.fromCharCode(64) + rev('liamg') + rev('moc.');
const getPh = () => rev('4400059991755');
const fmtPh = ph => `(${ph.slice(2, 4)}) ${ph.slice(4, 9)}-${ph.slice(9)}`;

/* ================= HELPERS ================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad = i => String(i).padStart(2, '0');
const isMobile = () => innerWidth <= 700;
const desk = $('#desktop');

// arrasto genérico com pointer capture: move(dx, dy, ev) a cada movimento, end(ev, moved) no fim
function drag(target, e, move, end) {
  target.setPointerCapture(e.pointerId);
  const sx = e.clientX, sy = e.clientY;
  const mv = ev => move(ev.clientX - sx, ev.clientY - sy, ev);
  const up = ev => {
    target.removeEventListener('pointermove', mv);
    target.removeEventListener('pointerup', up);
    target.removeEventListener('pointercancel', up);
    if (end) end(ev);
  };
  target.addEventListener('pointermove', mv);
  target.addEventListener('pointerup', up);
  target.addEventListener('pointercancel', up);
}

/* ================= ÍCONES (vetor com volume, reduzidos com pontilhado) =================
   Cada ícone é desenhado em vetor 48x48 com gradiente e brilho, depois reduzido pra 24px e 16px com borda dura
   e pontilhado ordenado na paleta de 216 cores; na tela, 48 e 32 mostram o de 24/16px ampliado 2x sem suavizar,
   no jeito dos ícones renderizados dos anos 90. */
const ICON_DEFS = '<defs><linearGradient id="gFolderBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c25a"/><stop offset="1" stop-color="#c97a16"/></linearGradient><linearGradient id="gFolderFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a3"/><stop offset=".45" stop-color="#f9c64f"/><stop offset="1" stop-color="#e2911f"/></linearGradient><linearGradient id="gFolderOBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6a160"/><stop offset="1" stop-color="#b4521a"/></linearGradient><linearGradient id="gFolderOFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd2a6"/><stop offset=".45" stop-color="#f6984d"/><stop offset="1" stop-color="#d0652a"/></linearGradient><linearGradient id="gFolderGBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9c4dc"/><stop offset="1" stop-color="#8a84a6"/></linearGradient><linearGradient id="gFolderGFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f0f8"/><stop offset=".5" stop-color="#d3cfe3"/><stop offset="1" stop-color="#aaa4c4"/></linearGradient><linearGradient id="gPaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e0cf"/></linearGradient><linearGradient id="gBrief" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5a465"/><stop offset=".5" stop-color="#d9722f"/><stop offset="1" stop-color="#a04a16"/></linearGradient><linearGradient id="gEnv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#e3d6b6"/></linearGradient><linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#77729a"/><stop offset=".3" stop-color="#eeecf6"/><stop offset=".55" stop-color="#c4c0d8"/><stop offset="1" stop-color="#5d5880"/></linearGradient><linearGradient id="gBeige" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#faf3e1"/><stop offset="1" stop-color="#c9bc98"/></linearGradient><radialGradient id="gScreen" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#5b49c4"/><stop offset="1" stop-color="#140f38"/></radialGradient><radialGradient id="gPlanet" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#c4b8ff"/><stop offset=".45" stop-color="#6a55d6"/><stop offset="1" stop-color="#22186a"/></radialGradient><linearGradient id="gRing" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd68a"/><stop offset="1" stop-color="#e0702c"/></linearGradient><linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f6c945"/><stop offset="1" stop-color="#cf8714"/></linearGradient><linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e2b2"/><stop offset="1" stop-color="#cf9b58"/></linearGradient><linearGradient id="gPower" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a8a"/><stop offset="1" stop-color="#c22f3d"/></linearGradient><linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6e2ff"/><stop offset="1" stop-color="#5aa6e8"/></linearGradient><linearGradient id="gHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fd0bf"/><stop offset="1" stop-color="#2e7f74"/></linearGradient><radialGradient id="gCD" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#d6d3e6"/><stop offset="1" stop-color="#8f8aae"/></radialGradient><radialGradient id="gBlob" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="gGloss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".7" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>';
const svg = s => `<svg viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`;
const shadow = '<ellipse cx="24" cy="44.5" rx="18" ry="2.2" fill="#000" opacity=".22"/>';
const folder = (back, front, extra = '') => svg(shadow
  + `<path d="M4 11a3 3 0 0 1 3-3h11.5l4 4H41a3 3 0 0 1 3 3v24H4z" fill="url(#${back})" stroke="#00000055"/>`
  + `<rect x="9" y="13" width="30" height="21" rx="1" fill="url(#gPaper)" stroke="#0000002a" transform="rotate(-4 24 23)"/>`
  + `<rect x="11" y="15.5" width="26" height="20" rx="1" fill="#fff" stroke="#0000001f" transform="rotate(2 24 24)"/>`
  + `<path d="M2.2 19.6A2 2 0 0 1 4.2 17.4h39.6a2 2 0 0 1 2 2.3l-2.7 19.5a3 3 0 0 1-3 2.6H7.9a3 3 0 0 1-3-2.6z" fill="url(#${front})" stroke="#00000060"/>`
  + `<path d="M4.6 19.4h38.8" stroke="#fff" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round"/>`
  + '<path d="M6 23.5q18-3.5 37-1.5" stroke="url(#gGloss)" stroke-width="3" fill="none" stroke-linecap="round"/>' + extra);

const ICON = {
  videoBroken: svg(shadow
    + '<path d="M9 4h20l11 11v29H9z" fill="#fff" stroke="#000000aa"/><path d="M29 4v11h11z" fill="#c9c9d6" stroke="#000000aa"/>'
    + '<rect x="12" y="19" width="25" height="19" fill="#1d1838"/><path d="M14 21v2m0 3v2m0 3v2m0 3v1M35 21v2m0 3v2m0 3v2m0 3v1" stroke="#fff" stroke-width="2"/>'
    + '<path d="M20 23l11 6-11 7z" fill="#3fd0c4"/>'
    + '<path d="M27 3l-5 13 6 6-8 10 4 5-5 9" fill="none" stroke="#fff" stroke-width="5"/><path d="M27 3l-5 13 6 6-8 10 4 5-5 9" fill="none" stroke="#000" stroke-width="1.4"/>'
    + '<circle cx="36" cy="37" r="8" fill="#d8262c" stroke="#fff" stroke-width="1.5"/><path d="M32.5 33.5l7 7m0-7l-7 7" stroke="#fff" stroke-width="2.6"/>'),
  folder: folder('gFolderBack', 'gFolderFront'),
  folderLogo: folder('gFolderOBack', 'gFolderOFront', '<circle cx="24" cy="30" r="5.5" fill="#fff" fill-opacity=".9" stroke="#a44c14" stroke-width="1.2"/><path d="M24 26.6l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z" fill="#e0702c"/>'),
  folderGray: folder('gFolderGBack', 'gFolderGFront'),
  paint: svg(shadow
    + '<path d="M24 6C12 6 3.5 13.6 3.5 23.3c0 8.1 6.3 13.2 12.3 13.2 3.1 0 4.3-1.9 4.3-4.1 0-2.3 1.6-3.7 4.1-3.7 8.3 0 20.3-1.2 20.3-11.4C44.5 11 35.5 6 24 6z" fill="url(#gWood)" stroke="#8a5a24"/>'
    + '<path d="M8 17c3-6 10-8.5 17-8.5" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none" stroke-linecap="round"/>'
    + '<circle cx="14.5" cy="27.5" r="3" fill="#7a4f1e" opacity=".35"/>'
    + [['#e0566b', 12.5, 19], ['#f6c945', 19.5, 13], ['#47b3a3', 28, 12.3], ['#5a48c9', 35.5, 16.5], ['#ef8a3c', 37.5, 24]]
      .map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}" stroke="#0000004d" stroke-width=".7"/><circle cx="${x}" cy="${y}" r="3.6" fill="url(#gBlob)"/>`).join('')
    + '<g transform="rotate(38 33 26)"><rect x="31" y="6" width="4.6" height="21" rx="2.3" fill="#7a3d12"/><rect x="31.6" y="7" width="1.4" height="19" rx=".7" fill="#fff" opacity=".35"/>'
    + '<rect x="30.5" y="26" width="5.6" height="5" fill="url(#gMetal)" stroke="#3a3260" stroke-width=".6"/><path d="M30.5 31h5.6l-.8 6.5c-.4 2.2-3.6 2.2-4 0z" fill="#d3423a"/></g>'),
  star: svg(shadow
    + '<path d="M24 3.5l6 12.6 13.8 1.8-10.1 9.6 2.6 13.7L24 34.5l-12.3 6.7 2.6-13.7-10.1-9.6L18 16.1z" fill="url(#gGold)" stroke="#9a5f0c" stroke-width="1.2" stroke-linejoin="round"/>'
    + '<path d="M24 9l4.2 8.8 9.6 1.3-7 6.7" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.3" stroke-linejoin="round"/>'
    + '<path d="M24 34.5l-12.3 6.7 2.6-13.7L24 24z" fill="#000" opacity=".08"/>'),
  briefcase: svg(shadow
    + '<path d="M17 13.5V11a3.5 3.5 0 0 1 3.5-3.5h7A3.5 3.5 0 0 1 31 11v2.5h-3.2V11.3a.8.8 0 0 0-.8-.8h-6a.8.8 0 0 0-.8.8v2.2z" fill="#4a2a12"/>'
    + '<rect x="3.5" y="13.5" width="41" height="28" rx="4" fill="url(#gBrief)" stroke="#6c2f0d"/>'
    + '<path d="M3.5 24.5c7 3 34 3 41 0" stroke="#6c2f0d" stroke-width="1.4" fill="none"/>'
    + '<rect x="5" y="15" width="38" height="5" rx="2.5" fill="#fff" opacity=".28"/>'
    + '<rect x="19.5" y="22" width="9" height="7.5" rx="1.6" fill="url(#gGold)" stroke="#8a5a14"/><rect x="22.5" y="25" width="3" height="2" rx=".6" fill="#8a5a14"/>'
    + '<path d="M8 41.5v-2M40 41.5v-2" stroke="#6c2f0d" stroke-width="1.5"/>'),
  mail: svg(shadow
    + '<rect x="3.5" y="10.5" width="41" height="29" rx="2.5" fill="url(#gEnv)" stroke="#7d6f50"/>'
    + '<path d="M4.5 38.5l15.5-13M43.5 38.5L28 25.5" stroke="#bba985" fill="none"/>'
    + '<path d="M4 11.5l20 16 20-16" fill="#f3e8cb" stroke="#7d6f50" stroke-linejoin="round"/>'
    + '<circle cx="24" cy="26.5" r="4.2" fill="#d3423a" stroke="#8a1f2a" stroke-width=".8"/><circle cx="24" cy="26.5" r="4.2" fill="url(#gBlob)"/>'),
  trash: svg(shadow
    + '<path d="M9.5 13.5h29l-3.2 27.3a3 3 0 0 1-3 2.7H15.7a3 3 0 0 1-3-2.7z" fill="url(#gMetal)" stroke="#3a3260"/>'
    + '<path d="M16 18.5l1.6 21.5M24 18.5v22M32 18.5l-1.6 21.5M14 26h20M14.7 33h18.6" stroke="#3a3260" stroke-opacity=".35"/>'
    + '<ellipse cx="24" cy="13.5" rx="15.5" ry="4.2" fill="#e4e1f0" stroke="#3a3260"/><ellipse cx="24" cy="13.6" rx="12.4" ry="2.7" fill="#4a4470"/>'),
  computer: svg(shadow
    + '<rect x="5.5" y="3.5" width="37" height="29" rx="3.5" fill="url(#gBeige)" stroke="#7d6f50"/>'
    + '<rect x="9.5" y="7.5" width="29" height="20" rx="2" fill="url(#gScreen)" stroke="#4a4030"/>'
    + '<path d="M11 9h13L13 26h-2z" fill="#fff" opacity=".1"/>'
    + '<rect x="13" y="11" width="9" height="2" rx="1" fill="#7fdccc"/><rect x="13" y="15" width="14" height="2" rx="1" fill="#ff9a4a" opacity=".85"/><rect x="13" y="19" width="6" height="2" rx="1" fill="#7fdccc" opacity=".7"/>'
    + '<circle cx="37" cy="30" r="1" fill="#6fbf4a"/>'
    + '<path d="M17 32.5h14l2 5H15z" fill="#cfc19c" stroke="#7d6f50"/>'
    + '<rect x="7.5" y="37.5" width="33" height="6" rx="1.6" fill="url(#gBeige)" stroke="#7d6f50"/><rect x="11" y="39.6" width="12" height="1.6" rx=".8" fill="#7d6f50" opacity=".4"/>'),
  planet: svg('<ellipse cx="24" cy="25" rx="21" ry="6.5" fill="none" stroke="url(#gRing)" stroke-width="3.2" opacity=".55" transform="rotate(-18 24 24)"/>'
    + '<circle cx="24" cy="24" r="13.5" fill="url(#gPlanet)" stroke="#1d1838" stroke-opacity=".5"/>'
    + '<path d="M11.5 29.5A21 6.5 -18 0 0 45 19" fill="none" stroke="url(#gRing)" stroke-width="3.2" stroke-linecap="round"/>'
    + '<ellipse cx="19" cy="18" rx="4" ry="2.5" fill="#fff" opacity=".35" transform="rotate(-30 19 18)"/>'),
  speaker: svg('<path d="M6 18h7l10-8v28l-10-8H6z" fill="#fffdf7" stroke="#1d1838" stroke-width="2"/>'
    + '<path d="M29 18c3 3 3 9 0 12M33.5 13.5c6 6 6 15 0 21" stroke="#1d1838" stroke-width="3" fill="none" stroke-linecap="round"/>'),
  image: svg(shadow
    + '<rect x="4.5" y="7.5" width="39" height="33" rx="2" fill="#fff" stroke="#7d6f50"/>'
    + '<rect x="8" y="11" width="32" height="22" fill="url(#gSky)"/>'
    + '<circle cx="32" cy="17" r="3.2" fill="#ffe27a"/>'
    + '<path d="M8 33l9-11 6 6.5 5-4.5 12 9z" fill="url(#gHill)"/>'),
  power: svg('<circle cx="24" cy="24" r="20" fill="url(#gPower)" stroke="#7a1520"/><ellipse cx="24" cy="15" rx="13" ry="7" fill="#fff" opacity=".25"/>'
    + '<path d="M16.5 16.5a10.5 10.5 0 1 0 15 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M24 11v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
  // ferramentas do Paint
  hand: svg('<path d="M24 4l7 7h-5v10h10v-5l7 7-7 7v-5H26v10h5l-7 7-7-7h5V27H12v5l-7-7 7-7v5h10V11h-5z" fill="#3a3260"/>'),
  pencil: svg('<path d="M8 40l3-10L33 8l7 7-22 22z" fill="url(#gGold)" stroke="#5e4a10" stroke-width="1.5"/><path d="M8 40l3-10 7 7z" fill="#f3e0b5" stroke="#5e4a10" stroke-width="1.5"/><path d="M8 40l1.5-5 3.5 3.5z" fill="#1d1838"/><path d="M33 8l7 7-3 3-7-7z" fill="#e0566b" stroke="#5e4a10" stroke-width="1.5"/>'),
  brush: svg('<rect x="21" y="3" width="7" height="22" rx="3" fill="#a04a16" stroke="#4a2a12" stroke-width="1.5"/><rect x="19.5" y="24" width="10" height="7" fill="url(#gMetal)" stroke="#3a3260" stroke-width="1.5"/><path d="M19.5 31h10l-1.5 10c-.6 3.5-6.4 3.5-7 0z" fill="#d3423a" stroke="#6a1520" stroke-width="1.5"/>'),
  spray: svg('<rect x="11" y="17" width="16" height="26" rx="3" fill="url(#gHill)" stroke="#1d5149" stroke-width="1.5"/><rect x="15" y="10" width="8" height="7" fill="#3a3260"/><path d="M23 12h4" stroke="#3a3260" stroke-width="2"/>'
    + [[33, 8], [38, 12], [34, 15], [41, 6], [37, 4], [42, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#3a3260"/>`).join('')),
  eraser: svg('<path d="M5 31l17-17 18 18-9 9H15z" fill="#f29ab4" stroke="#7a2a44" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 31l8-8 18 18H15z" fill="#fff" stroke="#7a2a44" stroke-width="1.5" stroke-linejoin="round"/>')
};
ICON.music = svg(shadow
  + '<circle cx="22" cy="22" r="19" fill="url(#gCD)" stroke="#5d5880"/>'
  + '<path d="M22 22L8.6 8.6A19 19 0 0 1 22 3z" fill="#ff8fd0" opacity=".45"/><path d="M22 22L35.4 35.4A19 19 0 0 1 22 41z" fill="#7fd6ff" opacity=".5"/>'
  + '<path d="M22 22L41 22A19 19 0 0 1 35.4 35.4z" fill="#fff7a0" opacity=".45"/>'
  + '<circle cx="22" cy="22" r="6.5" fill="#e9e7f2" stroke="#5d5880"/><circle cx="22" cy="22" r="2.6" fill="#3a3260"/>'
  + '<path d="M34 37V20.5l11-3.5v14.5" fill="none" stroke="#2d2180" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
  + '<ellipse cx="30" cy="38" rx="4.4" ry="3.5" fill="url(#gPlanet)" stroke="#2d2180" stroke-width="1.4"/><ellipse cx="41" cy="33" rx="4.4" ry="3.5" fill="url(#gPlanet)" stroke="#2d2180" stroke-width="1.4"/>'
  + '<path d="M34 20.5l11-3.5v4l-11 3.5z" fill="#2d2180"/>');

ICON.mine = svg(shadow
  + '<path d="M24 6v36M6 24h36M11.5 11.5l25 25M36.5 11.5l-25 25" stroke="#14121e" stroke-width="3.2" stroke-linecap="round"/>'
  + '<circle cx="24" cy="24" r="12.5" fill="#2b2840" stroke="#000"/><circle cx="19.5" cy="19.5" r="3.6" fill="#fff" opacity=".9"/>');
ICON.link = svg(shadow
  + '<circle cx="22" cy="21" r="17" fill="url(#gPlanet)" stroke="#1d1838" stroke-opacity=".6"/>'
  + '<path d="M5 21h34M22 4c-7.5 6-7.5 28 0 34M22 4c7.5 6 7.5 28 0 34M8 12.5h28M8 29.5h28" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" fill="none"/>'
  + '<rect x="27.5" y="28.5" width="15" height="15" fill="#fff" stroke="#000"/><path d="M31 40l7-7M33 33h5v5" stroke="#000" stroke-width="2" fill="none"/>');

ICON.bucket = svg('<path d="M9 22l14-14 16 16-14 14z" fill="url(#gMetal)" stroke="#2b2840" stroke-width="1.6" stroke-linejoin="round"/>'
  + '<path d="M9 22l16 16" stroke="#2b2840" stroke-width="1.6"/><path d="M23 8c-6-4-11 0-8 6" stroke="#2b2840" stroke-width="2" fill="none"/>'
  + '<path d="M39 24c3 5 6 9 6 12a3.5 3.5 0 0 1-7 0c0-3 1-7 1-12z" fill="#2f7fd0" stroke="#14306a"/>');
ICON.cards = svg(shadow
  + '<rect x="6" y="9" width="22" height="31" rx="2.5" fill="#5a48b0" stroke="#1d1838" transform="rotate(-12 17 24)"/>'
  + '<rect x="9" y="12" width="16" height="25" rx="1" fill="none" stroke="#a9a3c6" stroke-dasharray="2 2" transform="rotate(-12 17 24)"/>'
  + '<rect x="19" y="7" width="23" height="32" rx="2.5" fill="#fffdf6" stroke="#1d1838" transform="rotate(8 30 23)"/>'
  + '<path d="M30.5 15c-3 4-7 6-4.5 9.5 1.6 2 3.6.6 4.5-.8.9 1.4 2.9 2.8 4.5.8 2.5-3.5-1.5-5.5-4.5-9.5z" fill="#d3423a" transform="rotate(8 30 23)"/>'
  + '<path d="M28.5 29h4l-2-5z" fill="#d3423a" transform="rotate(8 30 23)"/>');
ICON.atlas = svg(shadow
  + '<path d="M7 8h15a4 4 0 0 1 4 4v29a3 3 0 0 0-3-3H7z" fill="#ef8a3c" stroke="#7a3a10"/>'
  + '<path d="M41 8H28a4 4 0 0 0-4 4v29a3 3 0 0 1 3-3h14z" fill="#47b3a3" stroke="#1f5d55"/>'
  + '<rect x="10" y="12" width="11" height="8" fill="#fff07a"/><rect x="10" y="22" width="11" height="8" fill="#f29ab4"/>'
  + '<rect x="28" y="12" width="10" height="8" fill="#5a48b0"/><rect x="28" y="22" width="10" height="8" fill="#fffdf6"/>'
  + '<path d="M10 33h10M28 33h10" stroke="#1d1838" stroke-width="1.6"/>');

// vetor -> PNG pequeno: borda dura, pontilhado Bayer 4x4 e cores "web-safe" (6 níveis por canal)
ICON.cv = svg(shadow
  + '<path d="M10.5 4.5h20l8 8v30h-28z" fill="url(#gPaper)" stroke="#7d6f50"/>'
  + '<path d="M30.5 4.5v8h8" fill="#e6e0cf" stroke="#7d6f50" stroke-linejoin="round"/>'
  + '<circle cx="18.5" cy="14.5" r="3.6" fill="#6a55d6"/><path d="M13 24c.6-3.6 2.8-5.2 5.5-5.2s4.9 1.6 5.5 5.2z" fill="#6a55d6"/>'
  + '<path d="M27 13.5h7M27 17.5h7M14 28h20M24 32h10M24 36h10" stroke="#a39674" stroke-width="1.8"/>'
  + '<rect x="4.5" y="30.5" width="17" height="9" rx="1" fill="#d3423a" stroke="#8a1f2a"/>'
  + '<path d="M7.5 37.5v-5h1.8a1.3 1.3 0 0 1 0 2.6H7.5M11.5 37.5v-5h1.4a2.5 2.5 0 0 1 0 5zM16.5 37.5v-5h2.6M16.5 35h2" stroke="#fff" stroke-width="1" fill="none"/>');

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
async function ditherRaster(svgText, W, H, amp = 30) {
  const im = new Image();
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
  await im.decode();
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = W; c.height = H;
  g.drawImage(im, 0, 0, W, H);
  ditherArea(g, 0, 0, W, H, amp);
  return c.toDataURL();
}
function ditherArea(g, x, y, W, H, amp) {
  const img = g.getImageData(x, y, W, H), a = img.data;
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 3] < 120) { a[i + 3] = 0; continue; }
    const p = i / 4, t = (BAYER[((p / W | 0) & 3) * 4 + (p % W & 3)] / 16 - .47) * amp;
    a[i + 3] = 255;
    for (let k = 0; k < 3; k++) a[i + k] = clamp(Math.round((a[i + k] + t) / 51) * 51, 0, 255);
  }
  g.putImageData(img, x, y);
}
// pasta com a logo da marca num adesivo branco na frente. A pasta é a mesma das outras (24px ampliada 2x);
// a logo vai em 48px, na mesma paleta pontilhada, senão vira borrão.
async function logoFolder(file) {
  const load = async src => { const im = new Image(); im.src = src; await im.decode(); return im; };
  const [base, lg] = await Promise.all([load(ICON_IMG['folder@24']), load(`assets/logos/${file}.webp`)]);
  const t = document.createElement('canvas'), tg = t.getContext('2d'), w0 = t.width = lg.naturalWidth, h0 = t.height = lg.naturalHeight;
  tg.drawImage(lg, 0, 0);
  const a = tg.getImageData(0, 0, w0, h0).data;
  let x0 = w0, y0 = h0, x1 = -1, y1 = -1; // recorta a margem transparente
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) if (a[(y * w0 + x) * 4 + 3] > 40) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) return ICON_IMG['folder@24'];
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = c.height = 48;
  g.imageSmoothingEnabled = false;
  g.drawImage(base, 0, 0, 48, 48);
  const L = 5, T = 19, W = 38, H = 22, sw = x1 - x0 + 1, sh = y1 - y0 + 1, k = Math.min((W - 2) / sw, (H - 2) / sh);
  g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(L + 1, T + 1, W, H);
  g.fillStyle = '#fff'; g.fillRect(L, T, W, H);
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(lg, x0, y0, sw, sh, L + (W - sw * k) / 2, T + (H - sh * k) / 2, sw * k, sh * k);
  ditherArea(g, L, T, W, H, 24);
  return c.toDataURL();
}
const ICON_IMG = {};
await Promise.all(Object.keys(ICON).flatMap(n => [16, 24].map(async px => {
  const s = ICON[n].replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" `).replace('aria-hidden="true">', 'aria-hidden="true">' + ICON_DEFS);
  ICON_IMG[n + '@' + px] = await ditherRaster(s, px, px, px === 16 ? 18 : 30);
})));
const ico = (name, size = 16) => {
  const px = size >= 48 ? 24 : 16, k = name + '@' + px;
  return `<span class="ico${size}"><img src="${ICON_IMG[k] || ICON_IMG['folder@' + px]}" data-k="${k}" alt="" draggable="false"></span>`;
};
// pastas com logo: geradas sem travar o boot; até ficarem prontas aparece a pasta comum, depois troca
const pIcon = p => p.logo ? 'L-' + p.logo : 'folder';
Promise.all([...new Set(PROJECTS.map(p => p.logo).filter(Boolean))].map(async f => {
  ICON_IMG[`L-${f}@16`] = ICON_IMG['folder@16'];
  try { ICON_IMG[`L-${f}@24`] = await logoFolder(f); } catch (e) { /* logo não carregou: fica a pasta comum */ }
})).then(() => $$('img[data-k^="L-"]').forEach(i => { if (ICON_IMG[i.dataset.k]) i.src = ICON_IMG[i.dataset.k]; }));
const GLYPH = {
  min: '<svg viewBox="0 0 10 10"><rect x="1" y="7" width="6" height="2" fill="currentColor"/></svg>',
  max: '<svg viewBox="0 0 10 10"><rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="1" y="1" width="8" height="2" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 10 10"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.8"/></svg>'
};

// ícones de traço do site anterior (competências)
const LINE = {
  branding: '<svg viewBox="0 0 36 36" fill="none"><circle cx="14" cy="18" r="10" stroke="currentColor" stroke-width="3"/><circle cx="22" cy="18" r="10" stroke="currentColor" stroke-width="3"/></svg>',
  uxui: '<svg viewBox="0 0 36 36" fill="none"><rect x="3" y="6" width="30" height="24" stroke="currentColor" stroke-width="3"/><line x1="3" y1="13" x2="33" y2="13" stroke="currentColor" stroke-width="3"/></svg>',
  video: '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="15" stroke="currentColor" stroke-width="3"/><path d="M15 12L24 18L15 24V12Z" fill="currentColor"/></svg>',
  social: '<svg viewBox="0 0 36 36" fill="none"><rect x="4" y="4" width="13" height="13" stroke="currentColor" stroke-width="3"/><rect x="20" y="4" width="13" height="13" stroke="currentColor" stroke-width="3"/><rect x="4" y="20" width="13" height="13" stroke="currentColor" stroke-width="3"/><circle cx="26.5" cy="26.5" r="6.5" stroke="currentColor" stroke-width="3"/></svg>',
  direcao: '<svg viewBox="0 0 36 36" fill="none"><path d="M18 5L33 31H3L18 5Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
  ia: '<svg viewBox="0 0 36 36" fill="none"><path d="M18 3L21.5 14.5L33 18L21.5 21.5L18 33L14.5 21.5L3 18L14.5 14.5L18 3Z" fill="currentColor"/></svg>'
};

/* ================= GERENCIADOR DE JANELAS ================= */

const wins = new Map();
let zTop = 10, cascade = 0, active = null;

function openWin(id, o) {
  const existing = wins.get(id);
  if (existing) { restore(existing); return existing; }

  const node = el(`<section class="win" role="dialog" aria-label="${esc(o.title)}" tabindex="-1">
    <header class="win-bar">${ico(o.icon)}<span class="win-title">${esc(o.title)}</span>
      <div class="win-btns"><button type="button" class="b-min" aria-label="Minimizar">${GLYPH.min}</button><button type="button" class="b-max" aria-label="Maximizar">${GLYPH.max}</button><button type="button" class="b-close" aria-label="Fechar">${GLYPH.close}</button></div>
    </header>
    ${o.menu ? `<div class="win-menu" aria-hidden="true">${o.menu.map(m => `<span>${m}</span>`).join('')}</div>` : ''}
    <div class="win-body"></div>
    ${o.status != null ? `<div class="win-status"><span>${o.status}</span></div>` : ''}
    <div class="win-resize" aria-hidden="true"></div>
  </section>`);

  const DW = desk.clientWidth, DH = desk.clientHeight;
  const W = Math.min(o.w || 560, DW - 16), H = Math.min(o.h || 420, DH - 16);
  const n = cascade++ % 6;
  const minX = DW - W - 8 >= 120 ? 120 : 8; // tenta não cobrir a coluna de ícones
  const x = clamp((DW - W) / 2 + (n - 2) * 28, minX, Math.max(minX, DW - W - 8));
  const y = clamp((DH - H) / 2 + (n - 2) * 24, 8, Math.max(8, DH - H - 8));
  node.style.cssText = `left:${x}px;top:${y}px;width:${W}px;height:${H}px`;
  if (isMobile() && !o.dialog) node.classList.add('max');

  const w = { id, node, o, body: $('.win-body', node) };
  wins.set(id, w);
  $('#windows').append(node);
  o.build(w.body, w);
  wire(w);
  w.task = el(`<button type="button" title="${esc(o.title)}">${ico(o.icon)}<span>${esc(o.title)}</span></button>`);
  w.task.addEventListener('click', () => {
    if (w.node.classList.contains('min')) restore(w);
    else if (active === w) minimize(w);
    else focus(w);
  });
  $('#tasks').append(w.task);
  focus(w);
  node.focus({ preventScroll: true });
  return w;
}

function wire(w) {
  const { node } = w, bar = $('.win-bar', node);
  node.addEventListener('pointerdown', () => focus(w), true);
  $('.b-close', node).addEventListener('click', () => closeWin(w));
  $('.b-min', node).addEventListener('click', () => minimize(w));
  $('.b-max', node).addEventListener('click', () => toggleMax(w));
  bar.addEventListener('dblclick', e => { if (!e.target.closest('button') && !isMobile()) toggleMax(w); });
  bar.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button') || node.classList.contains('max')) return;
    const ox = node.offsetLeft, oy = node.offsetTop;
    drag(bar, e, (dx, dy) => {
      node.style.left = clamp(ox + dx, 80 - node.offsetWidth, desk.clientWidth - 80) + 'px';
      node.style.top = clamp(oy + dy, 0, desk.clientHeight - 34) + 'px';
    });
  });
  const grip = $('.win-resize', node);
  grip.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const ow = node.offsetWidth, oh = node.offsetHeight;
    drag(grip, e, (dx, dy) => {
      node.style.width = Math.max(260, ow + dx) + 'px';
      node.style.height = Math.max(160, oh + dy) + 'px';
    });
  });
  node.addEventListener('keydown', e => { if (e.key === 'Escape' && !w.o.noEsc) closeWin(w); });
}

// janela da frente maximizada (no celular é sempre): o Pastinha e os cards saem da frente do conteúdo
const syncMax = () => { const t = topVisible(); desk.classList.toggle('max-open', !!t && t.node.classList.contains('max')); };
function focus(w) {
  if (active === w && w.node.style.zIndex == zTop) return syncMax();
  w.node.style.zIndex = ++zTop;
  active = w;
  for (const x of wins.values()) {
    x.node.classList.toggle('active', x === w);
    x.task.classList.toggle('on', x === w);
  }
  syncMax();
}
function topVisible() {
  let best = null;
  for (const x of wins.values()) if (!x.node.classList.contains('min') && (!best || +x.node.style.zIndex > +best.node.style.zIndex)) best = x;
  return best;
}
function blurActive() {
  active = null;
  for (const x of wins.values()) { x.node.classList.remove('active'); x.task.classList.remove('on'); }
  const t = topVisible();
  if (t) focus(t); else syncMax();
}
function minimize(w) { w.node.classList.add('min'); blurActive(); }
function restore(w) { w.node.classList.remove('min'); focus(w); }
function toggleMax(w) { w.node.classList.toggle('max'); focus(w); syncMax(); }
function closeWin(w) {
  if (w.o.onClose) w.o.onClose(w);
  w.node.remove(); w.task.remove(); wins.delete(w.id);
  if (active === w) blurActive(); else syncMax();
}
function setTitle(w, title) {
  $('.win-title', w.node).textContent = title;
  w.task.title = title;
  w.task.lastChild.textContent = title;
  w.node.setAttribute('aria-label', title);
}

/* ================= APPS ================= */

const APPS = {
  projetos: { label: 'Projetos', icon: 'folder', open: openProjetos },
  sobre: { label: 'Sobre mim', icon: 'paint', open: openPaint },
  competencias: { label: 'Competências', icon: 'star', open: openCompetencias },
  experiencia: { label: 'Experiência', icon: 'briefcase', open: openExperiencia },
  contato: { label: 'Contato', icon: 'mail', open: openContato },
  curriculo: { label: 'Currículo.pdf', icon: 'cv', open: openCurriculo },
  musica: { label: 'Rádio', icon: 'music', open: openRadio },
  lixeira: { label: 'Lixeira', icon: 'trash', open: openLixeira },
  welcome: { label: 'Bem-vindo', icon: 'computer', open: openWelcome },
  minas: { label: 'Campo Minado', icon: 'mine', open: openMinas },
  links: { label: 'Links Úteis', icon: 'link', open: openLinks },
  paint: { label: 'Paint', icon: 'paint', open: () => openPaint(true) },
  paciencia: { label: 'Paciência', icon: 'cards', open: openPaciencia },
  atlas: { label: 'Atlas de Estilos', icon: 'atlas', open: openAtlas },
  vaultmatch: { label: 'vaultmatch.rmvb', icon: 'videoBroken', open: openVaultmatch }
};
// Rádio: player próprio (visualizador, faixa, artista, controles) que comanda o player oficial do Spotify
// escondido, pela API de embed. As faixas vêm de radio-tracks.js (gerado por site-os-fonte/spotify_snapshot.py).
// Nunca toca sozinho: só depois do play de quem visita. Sem login no Spotify, cada faixa toca 30s de prévia.
const RADIO = window.RADIO && window.RADIO.tracks && window.RADIO.tracks.length ? window.RADIO : null;
const playlistId = () => RADIO && RADIO.playlist.split(':').pop();
// cada visita começa numa faixa sorteada, diferente da última vez (guardada no navegador)
function startTrack() {
  const n = RADIO ? RADIO.tracks.length : 1;
  let last = -1;
  try { last = parseInt(localStorage.getItem('radio-last'), 10); } catch (e) { /* sem localStorage */ }
  let i = Math.random() * n | 0;
  if (n > 1 && i === last) i = (i + 1 + (Math.random() * (n - 1) | 0)) % n;
  try { localStorage.setItem('radio-last', i); } catch (e) { /* sem localStorage */ }
  return i;
}
const radio = { ctrl: null, api: null, idx: startTrack(), want: false, seen: false, paused: true, buffering: false, pos: 0, dur: 0, at: 0, covers: {} };
const fmt = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${s / 60 | 0}:${pad(s % 60)}`; };

function spotifyApi() {
  return radio.api || (radio.api = new Promise((res, rej) => {
    window.onSpotifyIframeApiReady = res;
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = rej;
    document.head.append(s);
  }));
}
// capa e título oficiais da faixa (oEmbed do Spotify, com CORS liberado); cache por faixa
async function trackCover(uri) {
  if (!(uri in radio.covers)) radio.covers[uri] = fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(uri))
    .then(r => r.ok ? r.json() : {}).then(j => j.thumbnail_url || '').catch(() => '');
  return radio.covers[uri];
}

function openRadio() {
  if (!RADIO) return openWin('musica', { title: 'Rádio do Victor', icon: 'music', w: 380, h: 220, dialog: true,
    build(body) { body.innerHTML = `<div class="well empty">${ico('music', 48)}<p>A playlist ainda não foi configurada.</p></div>`; } });
  const ui = {};
  const N = 24, lv = new Float32Array(N), peak = new Float32Array(N);
  const COLS = ['#47b3a3', '#5cc4b4', '#f6c945', '#ef8a3c', '#e0566b'];
  const w = openWin('musica', {
    title: 'Rádio do Victor', icon: 'music', w: 400, h: 276, dialog: true,
    status: `${RADIO.tracks.length} faixas · sem login no Spotify, prévias de 30s`,
    onClose() { radio.want = false; if (radio.ctrl) radio.ctrl.destroy(); radio.ctrl = null; cancelAnimationFrame(ui.raf); },
    build(body, win) {
      ui.win = win;
      body.innerHTML = `<div class="radio">
        <div class="lcd"><img class="r-cover" alt=""><div class="r-info">
          <div class="r-title"><span></span></div><div class="r-artist"></div>
          <div class="r-time"><span class="r-state">❚❚ PAUSADO</span><span class="r-clock">0:00 / 0:00</span></div></div></div>
        <canvas class="r-vis" width="96" height="22" aria-hidden="true"></canvas>
        <div class="r-bar" role="slider" aria-label="Posição da música" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
        <div class="r-ctrls">
          <button type="button" class="btn r-prev" aria-label="Anterior">⏮</button>
          <button type="button" class="btn r-play" aria-label="Tocar">▶</button>
          <button type="button" class="btn r-next" aria-label="Próxima">⏭</button>
          <button type="button" class="btn r-list">☰ Lista</button>
        </div>
        <div class="r-host" aria-hidden="true"><div></div></div></div>`;
      ['cover', 'title', 'artist', 'state', 'clock', 'vis', 'bar', 'play', 'host'].forEach(k => { ui[k] = $('.r-' + k, body); });
      ui.titleSpan = $('span', ui.title);
      $('.r-prev', body).addEventListener('click', () => go(radio.idx - 1));
      $('.r-next', body).addEventListener('click', () => go(radio.idx + 1));
      ui.play.addEventListener('click', toggle);
      $('.r-list', body).addEventListener('click', openPlaylist);
      const seek = e => {
        if (!radio.ctrl || !radio.dur) return;
        const r = ui.bar.getBoundingClientRect(), k = clamp((e.clientX - r.left) / r.width, 0, 1);
        radio.ctrl.seek(k * radio.dur / 1000); radio.pos = k * radio.dur; radio.at = performance.now();
      };
      ui.bar.addEventListener('click', seek);
      ui.bar.addEventListener('keydown', e => {
        if (!radio.ctrl || !radio.dur || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        const t = clamp(radio.pos + (e.key === 'ArrowRight' ? 5000 : -5000), 0, radio.dur);
        radio.ctrl.seek(t / 1000); radio.pos = t; radio.at = performance.now();
      });
      show();
      draw();
    }
  });

  // mostra a faixa atual (sem tocar)
  function show() {
    const t = RADIO.tracks[radio.idx];
    ui.titleSpan.textContent = t.title; ui.artist.textContent = t.artist;
    ui.title.classList.toggle('long', ui.titleSpan.scrollWidth > ui.title.clientWidth);
    if (!radio.dur) ui.clock.textContent = `0:00 / ${fmt(t.ms)}`;
    ui.cover.removeAttribute('src');
    trackCover(t.uri).then(u => { if (u && RADIO.tracks[radio.idx] === t) ui.cover.src = u; });
    ui.win.node.querySelector('.win-status span').textContent = `Faixa ${radio.idx + 1} de ${RADIO.tracks.length} · sem login no Spotify, prévias de 30s`;
  }
  function paintState() {
    const playing = radio.want && !radio.paused;
    ui.play.textContent = playing ? '❚❚' : '▶';
    ui.play.setAttribute('aria-label', playing ? 'Pausar' : 'Tocar');
    ui.state.textContent = radio.want && (radio.buffering || radio.paused) ? '… CARREGANDO' : playing ? '▶ TOCANDO' : '❚❚ PAUSADO';
  }
  // cria o player escondido do Spotify na primeira vez que alguém dá play
  async function ctrl() {
    if (radio.ctrl) return radio.ctrl;
    const API = await spotifyApi();
    return new Promise(res => API.createController(ui.host.firstElementChild, { uri: RADIO.tracks[radio.idx].uri, width: 250, height: 80 }, c => {
      radio.ctrl = c;
      c.addListener('ready', () => res(c));
      c.addListener('playback_update', ({ data }) => {
        if (data.playingURI && data.playingURI !== RADIO.tracks[radio.idx].uri) return; // atualização de faixa antiga
        radio.paused = data.isPaused; radio.buffering = data.isBuffering;
        radio.pos = data.position; radio.dur = data.duration; radio.at = performance.now();
        if (!data.isPaused) radio.seen = true;
        // acabou a faixa (parou sozinha depois de tocar) -> próxima
        if (radio.want && radio.seen && data.isPaused && !data.isBuffering && (data.position === 0 || data.position >= data.duration - 1200)) {
          radio.seen = false; go(radio.idx + 1); return;
        }
        paintState();
      });
    }));
  }
  async function go(i) {
    radio.idx = (i + RADIO.tracks.length) % RADIO.tracks.length;
    radio.seen = false; radio.ending = false; radio.pos = 0; radio.dur = 0; radio.paused = true;
    show(); paintState();
    if (!radio.ctrl) return;
    radio.ctrl.loadUri(RADIO.tracks[radio.idx].uri);
    if (radio.want) setTimeout(() => radio.ctrl && radio.want && radio.ctrl.play(), 700);
  }
  async function toggle() {
    if (radio.want) { radio.want = false; if (radio.ctrl) radio.ctrl.pause(); paintState(); return; }
    radio.want = true; paintState();
    const first = !radio.ctrl, c = await ctrl();
    if (radio.want) first || !radio.seen ? c.play() : c.resume();
    pausePlaylistWin();
  }

  // visualizador: barras em blocos (o áudio do Spotify não é acessível, então o movimento é sintetizado
  // e só anda enquanto a música toca)
  function draw(now = 0) {
    if (!ui.vis.isConnected) return;
    const g = ui.vis.getContext('2d'), W = ui.vis.width, H = ui.vis.height, bw = W / N;
    const on = radio.want && !radio.paused && !radio.buffering && !reduceMotion();
    if (on) {
      const t = now / 1000, beat = Math.pow(Math.max(0, Math.sin(t * 7.3)), 6);
      for (let i = 0; i < N; i++) {
        const k = i / N, base = .75 - k * .45;
        const v = clamp(base * (.45 + .35 * Math.sin(t * (2.1 + i * .37) + i * 1.7) * Math.sin(t * 1.3 + i)) + beat * (1 - k) * .45 + Math.random() * .12, 0, 1);
        lv[i] = Math.max(v, lv[i] - .04);
      }
      const ms = Math.min(radio.pos + (radio.paused ? 0 : now - radio.at), radio.dur || Infinity);
      // o Spotify às vezes demora a avisar que a faixa acabou: passou do fim, vai pra próxima
      if (radio.dur && radio.pos + now - radio.at > radio.dur + 700 && !radio.ending) { radio.ending = true; go(radio.idx + 1); }
      ui.clock.textContent = `${fmt(ms)} / ${fmt(radio.dur || RADIO.tracks[radio.idx].ms)}`;
      $('i', ui.bar).style.width = (radio.dur ? clamp(ms / radio.dur, 0, 1) * 100 : 0) + '%';
      ui.bar.setAttribute('aria-valuenow', Math.round(radio.dur ? ms / radio.dur * 100 : 0));
    } else for (let i = 0; i < N; i++) lv[i] = Math.max(0, lv[i] - .03);
    g.fillStyle = '#0d0b1f'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      const h = Math.round(lv[i] * H / 2) * 2;
      peak[i] = Math.max(h, peak[i] - .35);
      for (let y = 0; y < h; y += 2) { g.fillStyle = COLS[Math.min(COLS.length - 1, y / H * COLS.length | 0)]; g.fillRect(i * bw | 0, H - y - 2, Math.ceil(bw) - 1, 1); }
      if (peak[i] > 1) { g.fillStyle = '#fff'; g.fillRect(i * bw | 0, H - Math.round(peak[i]) - 2, Math.ceil(bw) - 1, 1); }
    }
    ui.raf = requestAnimationFrame(draw);
  }
  return w;
}

// lista de reprodução: a tela do próprio Spotify; se tocar por lá, o player pequeno pausa (e vice-versa)
let listCtrl = null;
const pausePlaylistWin = () => { if (listCtrl) listCtrl.pause(); };
function openPlaylist() {
  openWin('musica-lista', {
    title: 'Lista de reprodução — Spotify', icon: 'music', w: 420, h: 520,
    status: esc(RADIO.name),
    onClose() { if (listCtrl) listCtrl.destroy(); listCtrl = null; },
    build(body) {
      body.innerHTML = '<div class="radio-list"><div class="r-embed"></div></div>';
      spotifyApi().then(API => API.createController($('.r-embed', body), { uri: RADIO.playlist, width: '100%', height: '100%' }, c => {
        listCtrl = c;
        c.addListener('playback_update', ({ data }) => {
          if (!data.isPaused && radio.want) { radio.want = false; if (radio.ctrl) radio.ctrl.pause(); const p = $('.r-play'); if (p) { p.textContent = '▶'; $('.r-state').textContent = '❚❚ PAUSADO'; } }
        });
      })).catch(() => { $('.r-embed', body).innerHTML = `<div class="well empty"><p>Não deu pra carregar o Spotify agora.</p></div>`; });
    }
  });
}
const openApp = id => APPS[id] && APPS[id].open();

// trailer do jogo: celular recebe o corte em pé, computador o deitado
function openVaultmatch() {
  const mobile = isMobile();
  openWin('vaultmatch', {
    title: 'vaultmatch.rmvb', icon: 'videoBroken', w: 860, h: 520,
    build(body) {
      body.innerHTML = `<video src="assets/video/vaultmatch-${mobile ? 'mobile' : 'desktop'}.mp4" controls autoplay playsinline aria-label="Trailer do jogo Vaultmatch" style="display:block;width:100%;height:100%;object-fit:contain;background:#000"></video>`;
      $('video', body).addEventListener('play', () => { // não toca por cima da rádio
        pausePlaylistWin();
        if (radio.want) { radio.want = false; if (radio.ctrl) radio.ctrl.pause(); }
      });
    }
  });
}

// um clique (ou toque, ou Enter) abre; a seleção fica marcada pra mostrar o que foi aberto
function fileLike(btn, group, open) {
  btn.addEventListener('click', () => {
    $$('.sel', group).forEach(x => x.classList.remove('sel'));
    btn.classList.add('sel');
    open();
  });
}

const ROOT = 'C:\\Victor\\Projetos';
// barra de endereço estilo Explorer; "Acima" volta pra pasta Projetos
const toolbar = (icon, path, up) => `<div class="toolbar"><div class="tb-row">
  <button type="button" class="tb-btn" data-up ${up ? '' : 'disabled'}>⬆ Acima</button>
  <span class="tb-label">Endereço</span><div class="addr-box">${ico(icon)}<span>${esc(path)}</span></div>
  <a class="tb-btn" href="https://be.net/bnvictor" target="_blank" rel="noopener">Behance ↗</a></div></div>`;

function openProjetos() {
  openWin('projetos', {
    title: ROOT, icon: 'folder', w: 720, h: 520,
    menu: ['Arquivo', 'Editar', 'Exibir', 'Favoritos', 'Ajuda'],
    status: `${PROJECTS.length + 1} objeto(s)`,
    build(body) {
      body.innerHTML = `<div class="explorer">${toolbar('folder', ROOT, false)}
        <div class="well"><div class="infobar"><i>i</i>Peças de branding, campanhas e social media para marcas de diferentes segmentos — de negócios locais a grandes contas.</div>
        <div class="files"></div></div></div>`;
      const files = $('.files', body);
      const add = (icon, name, open) => {
        const b = el(`<button type="button" class="file">${ico(icon, 48)}<span>${esc(name)}</span></button>`);
        fileLike(b, files, open);
        files.append(b);
      };
      add('folderLogo', 'Marcas Atendidas', openLogos);
      PROJECTS.forEach(p => add(pIcon(p), p.name, () => openProject(p)));
    }
  });
}

function thumbsHTML(list, cls = '') {
  return `<div class="thumbs ${cls}">${list.map((it, i) =>
    `<button type="button" class="thumb" data-i="${i}"><img src="${it.thumb || it.src}" alt="${esc(it.alt)}" loading="lazy" decoding="async"><span>${esc(it.file)}</span></button>`).join('')}</div>`;
}

// janela de pasta: cabeçalho (título, tags, texto) + miniaturas que abrem no visualizador
function folderWin(id, icon, name, tags, desc, list, cls = '', pick = openViewer, up = openProjetos) {
  openWin(id, {
    title: `${ROOT}\\${name}`, icon, w: 740, h: 560,
    menu: ['Arquivo', 'Editar', 'Exibir', 'Favoritos', 'Ajuda'],
    status: `${list.length} objeto(s)`,
    build(body) {
      body.innerHTML = `<div class="explorer">${toolbar(icon, `${ROOT}\\${name}`, true)}
        <div class="well"><div class="proj-head">${ico(icon, 48)}<div>
          <h2>${esc(name)}</h2>
          <div class="proj-tags">${tags.map((t, i) => `<span class="proj-tag${i ? ' o' : ''}">${esc(t)}</span>`).join('')}</div>
          <p>${esc(desc)}</p></div></div>${thumbsHTML(list, cls)}</div></div>`;
      body.addEventListener('click', e => {
        if (e.target.closest('[data-up]')) return up();
        const t = e.target.closest('.thumb');
        if (t) pick(list, +t.dataset.i, name);
      });
    }
  });
}

const pieces = p => Array.from({ length: p.n }, (_, i) => ({
  src: `assets/projetos/${p.dir}/${pad(i + 1)}.webp`, thumb: `assets/projetos/${p.dir}/t/${pad(i + 1)}.webp`, file: `${pad(i + 1)}.webp`, alt: `${p.tag.split(' · ')[0]} — peça ${i + 1} de ${p.n} para ${p.name}`
}));

function openProject(p) {
  folderWin('p-' + p.dir, pIcon(p), p.name, [p.tag, `${p.n} peças`], p.desc, pieces(p));
}

// marca com peças no portfólio abre uma pasta com elas; sem peças, mostra a logo no visualizador
function openLogos() {
  const list = LOGOS.map(([name, f]) => {
    const ps = PROJECTS.filter(p => p.logo === f), n = ps.reduce((s, p) => s + p.n, 0);
    return { src: `assets/logos/${f}.webp`, file: n ? `${name} · ${n} peças` : name, alt: `Direção de arte para ${name} — Victor Nascimento Barbosa`, name, f, ps };
  }).sort((a, b) => !!b.ps.length - !!a.ps.length);
  folderWin('logos', 'folderLogo', 'Marcas Atendidas', ['Agências · Estúdios · Freelancer', `${list.length} marcas`],
    'Um agregado de trabalhos realizados em agências, estúdios e como freelancer — marcas que confiaram no meu olhar para traduzir suas identidades em design. Clique numa marca para ver as peças.',
    list, 'logos', (l, i) => l[i].ps.length ? openBrand(l[i]) : openViewer(l, i, 'Marcas Atendidas'));
}

function openBrand({ name, f, ps }) {
  const list = ps.flatMap(p => pieces(p).map(it => ps.length > 1 ? { ...it, file: `${p.name} · ${it.file}` } : it));
  folderWin('m-' + f, 'L-' + f, name, [...new Set(ps.map(p => p.tag))].concat(`${list.length} peças`),
    ps.length > 1 ? `Projetos: ${ps.map(p => p.name).join(' · ')}.` : ps[0].desc, list, '', openViewer, openLogos);
}

function openViewer(list, i, title) {
  const w = openWin('viewer', {
    title: 'Visualizador', icon: 'image', w: 520, h: 660,
    build(body, w) {
      body.innerHTML = `<div class="viewer"><div class="viewer-stage"><img alt=""></div>
        <div class="viewer-bar"><button type="button" class="btn" data-d="-1" aria-label="Anterior">◀</button><span class="count"></span><button type="button" class="btn" data-d="1" aria-label="Próxima">▶</button></div></div>`;
      $('.viewer-bar', body).addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) w.go(+b.dataset.d); });
      w.node.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') w.go(-1);
        if (e.key === 'ArrowRight') w.go(1);
      });
      w.go = d => w.show((w.i + d + w.list.length) % w.list.length);
      w.show = k => {
        w.i = k;
        const it = w.list[k], img = $('img', body);
        img.src = it.src; img.alt = it.alt;
        $('.count', body).textContent = `${k + 1} / ${w.list.length}`;
        setTitle(w, `${it.file} — ${w.title}`);
      };
    }
  });
  w.list = list; w.title = title;
  w.show(i);
  w.node.focus({ preventScroll: true });
}

// free = Paint em branco (menu Categorias): sem a folha do "Sobre mim", com balde de tinta e Salvar
function openPaint(free = false) {
  const coarse = matchMedia('(pointer: coarse)').matches;
  openWin(free ? 'paint' : 'sobre', {
    title: free ? 'sem título - Paint' : 'sobre-mim.bmp - Paint', icon: 'paint', w: free ? 760 : 860, h: free ? 560 : 620,
    menu: ['Arquivo', 'Editar', 'Exibir', 'Imagem', 'Cores', 'Ajuda'],
    build(body, w) {
      const tools = [['hand', 'Mover / rolar'], ['pencil', 'Lápis'], ['brush', 'Pincel'], ['spray', 'Spray'], ['eraser', 'Borracha'], ['bucket', 'Balde de tinta']]
        .filter(([t]) => free ? t !== 'hand' : t !== 'bucket');
      const colors = ['#1a1433', '#6d6596', '#d3423a', '#ef8a3c', '#f6c945', '#6fbf4a', '#3d8f84', '#2f7fd0',
        '#fffdf6', '#a9a3c6', '#f29ab4', '#c8601f', '#fff07a', '#b6e3a0', '#6cc4b4', '#5a48b0'];
      body.innerHTML = `<div class="paint">
        <div class="tools" role="toolbar" aria-label="Ferramentas">
          ${tools.map(([t, l]) => `<button type="button" data-t="${t}" title="${l}" aria-label="${l}">${ico(t)}</button>`).join('')}
          <button type="button" class="wide" data-clear title="Limpar desenho">LIMPAR</button>
          ${free ? '<button type="button" class="wide" data-save title="Salvar desenho em PNG">SALVAR</button>' : ''}
        </div>
        <div class="canvas-wrap"><div class="paper${free ? ' blank' : ''}">${free ? '' : `
          <div class="sheet">
            <h2 class="h1">Victor Nascimento Barbosa</h2>
            <svg class="scrawl" viewBox="0 0 330 16" preserveAspectRatio="none" aria-hidden="true"><path d="M4 10C60 3 120 14 180 7s110-3 144 2" stroke="#d3423a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
            <div class="sheet-row">
              <figure class="photo">
                <img src="assets/foto/avatar-paint.png" alt="Foto de Victor Nascimento Barbosa" draggable="false">
                <img class="bw" src="assets/foto/avatar-paint-bw.png" alt="" aria-hidden="true" draggable="false">
                <svg viewBox="0 0 250 320" preserveAspectRatio="none" aria-hidden="true"><path d="M10 14 242 7l3 300L7 313Z M5 20 238 11" stroke="#d3423a" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>
              </figure>
              <div class="notes">
                <span class="eu">← eu :)</span>
                <div>Diretor de Arte e Designer Gráfico — Identidade Visual, Social Media, Campanhas e Design com IA. Salvador, BA.</div>
                <ul>
                  <li><b>Localização:</b> Salvador, Bahia — Brasil</li>
                  <li><b>Disponibilidade:</b> Aberto a vagas e freelas — híbrido ou remoto</li>
                  <li><b>Currículo:</b> <a href="${CV_PDF}" download>baixar PDF</a></li>
                  <li><b>Formação:</b> Design Gráfico — UNIFACS (2019–2023)</li>
                  <li><b>Especialização:</b> UX/UI Designer — EBAC (em andamento)</li>
                </ul>
              </div>
            </div>
            <p>Sou <span class="mk">Designer Gráfico e Diretor de Arte</span> com mais de 5 anos criando identidade visual, social media e campanhas para agências, prefeituras e marcas da Bahia. Cuido do projeto inteiro: conceito, direção de arte, produção e entrega, em saúde, varejo, indústria, gestão pública, eventos e instituições sociais.</p>
            <p>Minha formação em Design Gráfico (UNIFACS), somada à especialização em andamento em UX/UI (EBAC), me permite unir estética refinada a uma visão estratégica focada na experiência do usuário e em resultados práticos de negócios.</p>
            <p>Em 2026 foram <span class="mk">286 peças em 4 meses</span> para duas contas de gestão pública e um plano de 156 posts por ano para a indústria. Também crio sites rápidos e estou produzindo um jogo 3D, usando Claude Code, Codex e Antigravity no desenvolvimento.</p>
          </div>`}
          <canvas aria-label="Área de desenho"></canvas>
        </div></div>
        <div class="palette">
          <div class="cur-color" title="Cor atual"><i></i></div>
          <div class="swatches">${colors.map(c => `<button type="button" style="background:${c}" data-c="${c}" aria-label="Cor ${c}"></button>`).join('')}</div>
          <span class="paint-pos">—</span>
        </div></div>`;

      const paper = $('.paper', body), cv = $('canvas', paper), ctx = cv.getContext('2d');
      const pos = $('.paint-pos', body), cur = $('.cur-color i', body);
      let tool = coarse && !free ? 'hand' : 'pencil', color = free ? '#1a1433' : '#d3423a', down = false, last = null;
      const setTool = t => {
        tool = t;
        $$('[data-t]', body).forEach(b => b.classList.toggle('on', b.dataset.t === t));
        paper.classList.toggle('hand-tool', t === 'hand');
      };
      const setColor = c => { color = c; cur.style.background = c; };
      setTool(tool); setColor(color);
      $('.tools', body).addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if ('clear' in b.dataset) ctx.clearRect(0, 0, cv.width, cv.height);
        else if ('save' in b.dataset) save();
        else setTool(b.dataset.t);
      });
      $('.swatches', body).addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) setColor(b.dataset.c); });

      // o canvas acompanha o tamanho do papel sem perder o desenho
      const fit = () => {
        const W = paper.clientWidth, H = paper.clientHeight;
        if (!W || (cv.width === W && cv.height === H)) return;
        const old = document.createElement('canvas');
        old.width = cv.width; old.height = cv.height;
        old.getContext('2d').drawImage(cv, 0, 0);
        cv.width = W; cv.height = H;
        ctx.drawImage(old, 0, 0);
      };
      const ro = new ResizeObserver(fit); ro.observe(paper);
      w.o.onClose = () => ro.disconnect();

      const stroke = (a, b) => {
        ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
        ctx.fillStyle = ctx.strokeStyle = color;
        if (tool === 'spray') {
          for (let i = 0; i < 22; i++) {
            const r = Math.random() * 12, a2 = Math.random() * Math.PI * 2;
            ctx.fillRect(b[0] + Math.cos(a2) * r, b[1] + Math.sin(a2) * r, 1.5, 1.5);
          }
          return;
        }
        ctx.lineWidth = { pencil: 2, brush: 8, eraser: 22 }[tool];
        ctx.lineCap = tool === 'pencil' ? 'square' : 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      };
      // salva com fundo branco (o canvas é transparente por cima do papel)
      const save = () => {
        const out = document.createElement('canvas'), g = out.getContext('2d');
        out.width = cv.width; out.height = cv.height;
        g.fillStyle = '#fff'; g.fillRect(0, 0, out.width, out.height); g.drawImage(cv, 0, 0);
        out.toBlob(b => {
          const a = el(`<a download="desenho-paint.png" href="${URL.createObjectURL(b)}"></a>`);
          document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        });
      };
      // balde: pinta a área da mesma cor (exata, sem tolerância, como o Paint antigo)
      const fill = (x, y) => {
        const W = cv.width, H = cv.height, img = ctx.getImageData(0, 0, W, H), d = new Uint32Array(img.data.buffer);
        const n = parseInt(color.slice(1), 16), c = (255 << 24 | (n & 255) << 16 | (n >> 8 & 255) << 8 | n >> 16) >>> 0;
        const s0 = (y | 0) * W + (x | 0), t = d[s0];
        if (t === c) return;
        const st = [s0];
        while (st.length) {
          const i = st.pop();
          if (d[i] !== t) continue;
          d[i] = c;
          const px = i % W;
          if (px > 0) st.push(i - 1);
          if (px < W - 1) st.push(i + 1);
          if (i >= W) st.push(i - W);
          if (i < W * (H - 1)) st.push(i + W);
        }
        ctx.putImageData(img, 0, 0);
      };
      cv.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        if (tool === 'bucket') return fill(e.offsetX, e.offsetY);
        down = true; cv.setPointerCapture(e.pointerId);
        last = [e.offsetX, e.offsetY]; stroke(last, last);
      });
      cv.addEventListener('pointermove', e => {
        pos.textContent = `${Math.round(e.offsetX)}, ${Math.round(e.offsetY)}px`;
        if (!down) return;
        const p = [e.offsetX, e.offsetY]; stroke(last, p); last = p;
      });
      const stop = () => { down = false; };
      cv.addEventListener('pointerup', stop);
      cv.addEventListener('pointercancel', stop);
      cv.addEventListener('pointerleave', () => { pos.textContent = '—'; if (photo) photo.classList.remove('hot'); });
      // o canvas cobre a foto, então o :hover dela nunca dispara: revela a versão colorida pela posição do mouse
      const photo = $('.photo', body);
      if (photo) cv.addEventListener('pointermove', e => {
        const r = photo.getBoundingClientRect();
        photo.classList.toggle('hot', e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom);
      });
    }
  });
}

function openCompetencias() {
  openWin('competencias', {
    title: 'Competências', icon: 'star', w: 840, h: 620,
    status: `${SKILLS.length} competências · ${TOOLS.reduce((n, t) => n + t[1].length, 0)} ferramentas`,
    build(body) {
      body.innerHTML = `<div class="pad">
        <div class="h-sec">Competências</div>
        <div class="cards">${SKILLS.map(([t, i, d]) => `<article class="card"><div class="card-h">${esc(t)}</div>
          <div class="card-body"><div class="card-ico">${LINE[i]}</div><p>${esc(d)}</p></div></article>`).join('')}</div>
        <div class="h-sec" style="margin-top:24px">Ferramentas</div>
        <div class="groups">${TOOLS.map(([cat, items]) => `<div class="group"><h4>${esc(cat)}</h4><ul>${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}</div>
      </div>`;
    }
  });
}

function openExperiencia() {
  const table = (rows, a, b) => `<div class="well table-well"><table class="details"><thead><tr><th>${a}</th><th>${b}</th><th>Período</th></tr></thead><tbody>
    ${rows.map(([r, c, t]) => `<tr><td>${esc(r)}</td><td>${esc(c)}</td><td><span class="pill">${esc(t)}</span></td></tr>`).join('')}</tbody></table></div>`;
  openWin('experiencia', {
    title: 'Experiência', icon: 'briefcase', w: 780, h: 600,
    status: `${JOBS.length} experiências · ${EDU.length} formações`,
    build(body) {
      body.innerHTML = `<div class="pad">
        <div class="h-sec">Experiência</div>${table(JOBS, 'Cargo', 'Empresa')}
        <div class="note"><b>★ Clientes e marcas de destaque:</b> Fortline Nordeste, Prefeituras de Santana, Cansanção e Canudos, Instituto ACM (Rede Bahia/Globo), Veracel, Somar Plaza, Arena Fonte Nova, Jovem Pan, Clínica AFAC, La’pomme, entre outros.</div>
        <div class="note"><b>◆ Projetos de tecnologia (2026):</b> VAULTMATCH, jogo 3D de combate veicular com 26 veículos, 24 personagens e 6 mapas (direção de arte e produção com IA); este site.</div>
        <div class="h-sec">Formação</div>${table(EDU, 'Curso', 'Instituição')}
      </div>`;
    }
  });
}

function openContato() {
  openWin('contato', {
    title: 'Contato', icon: 'mail', w: 520, h: 500,
    build(body) {
      body.innerHTML = `<div class="contact-head">${ico('mail', 48)}<div><h3>Fale comigo!</h3><div>Aberto a vagas e freelas — híbrido ou remoto.</div></div></div>
        <div class="pad"><div class="links">
          <a class="link-row" href="https://be.net/bnvictor" target="_blank" rel="noopener"><span class="badge be">Bē</span><span>Behance<small>be.net/bnvictor</small></span><span>↗</span></a>
          <a class="link-row" href="https://linkedin.com/in/bnvictor/" target="_blank" rel="noopener"><span class="badge li">in</span><span>LinkedIn<small>linkedin.com/in/bnvictor</small></span><span>↗</span></a>
          <a class="link-row" href="https://wa.me/${getPh()}" target="_blank" rel="noopener"><span class="badge wa">WA</span><span>WhatsApp<small>${fmtPh(getPh())}</small></span><span>↗</span></a>
          <a class="link-row" href="mailto:${getEm()}"><span class="badge em">@</span><span>E-mail<small>${getEm()}</small></span><span>↗</span></a>
          <a class="link-row" href="${CV_PDF}" download><span class="badge cv">CV</span><span>Currículo em PDF<small>baixar · 2 páginas</small></span><span>↓</span></a>
        </div>
        <div style="margin-top:18px;text-align:center"><button type="button" class="btn orange" id="cta">Fale comigo no WhatsApp →</button></div></div>`;
      $('#cta', body).addEventListener('click', () => window.open('https://wa.me/' + getPh(), '_blank', 'noopener'));
    }
  });
}

/* Campo Minado: 9x9 com 10 minas. O 1º clique nunca é mina; clique direito (ou toque longo / modo bandeira
   no celular) marca; clicar num número com as bandeiras certas em volta abre os vizinhos. */
function openMinas() {
  openWin('minas', {
    title: 'Campo Minado', icon: 'mine', w: 266, h: 380,
    build(body) {
      const N = 9, M = 10;
      body.innerHTML = `<div class="mines"><div class="ms-head"><span class="ms-led" aria-label="Minas restantes"></span>
        <button type="button" class="ms-face" aria-label="Novo jogo"></button><span class="ms-led" aria-label="Tempo"></span></div>
        <div class="ms-grid" role="group" aria-label="Campo 9 por 9"></div>
        <label class="ms-flag"><input type="checkbox"> Modo bandeira</label></div>`;
      const grid = $('.ms-grid', body), face = $('.ms-face', body), [cnt, clk] = $$('.ms-led', body), flagMode = $('.ms-flag input', body);
      let cells, mines, opened, flags, over, timer;
      const nb = i => { const x = i % N, y = i / N | 0, r = [];
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const X = x + dx, Y = y + dy;
          if ((dx || dy) && X >= 0 && Y >= 0 && X < N && Y < N) r.push(Y * N + X);
        }
        return r; };
      const led = (e, v) => { e.textContent = String(clamp(v, 0, 999)).padStart(3, '0'); };
      const has = (i, c) => cells[i].classList.contains(c);
      const setFace = f => { face.textContent = f + '\uFE0E'; };
      function reset() {
        clearInterval(timer); mines = null; opened = 0; flags = 0; over = false;
        setFace('☺'); led(cnt, M); led(clk, 0);
        grid.innerHTML = Array.from({ length: N * N }, (_, i) => `<button type="button" class="ms-c" data-i="${i}" aria-label="Fechada"></button>`).join('');
        cells = $$('.ms-c', grid);
      }
      function plant(safe) {
        const ban = new Set([safe, ...nb(safe)]);
        mines = new Set();
        while (mines.size < M) { const i = Math.random() * N * N | 0; if (!ban.has(i)) mines.add(i); }
        const t0 = Date.now();
        timer = setInterval(() => { if (!body.isConnected) clearInterval(timer); else led(clk, (Date.now() - t0) / 1000 | 0); }, 1000);
      }
      function reveal(i) {
        if (has(i, 'open') || has(i, 'flag')) return;
        if (mines.has(i)) return lose(i);
        const stack = [i];
        while (stack.length) {
          const k = stack.pop(), b = cells[k];
          if (has(k, 'open') || has(k, 'flag')) continue;
          const n = nb(k).filter(j => mines.has(j)).length;
          b.classList.add('open'); opened++;
          b.textContent = n || ''; b.dataset.n = n;
          b.setAttribute('aria-label', n ? `${n} mina${n > 1 ? 's' : ''} em volta` : 'Vazia');
          if (!n) stack.push(...nb(k));
        }
        if (opened === N * N - M) win();
      }
      function end(f) { over = true; clearInterval(timer); setFace(f); }
      function lose(i) {
        cells.forEach((c, j) => {
          if (mines.has(j) && !has(j, 'flag')) { c.classList.add('mine'); c.setAttribute('aria-label', 'Mina'); }
          if (!mines.has(j) && has(j, 'flag')) c.classList.add('wrong');
        });
        cells[i].classList.add('boom');
        end('☹');
      }
      function win() { mines.forEach(j => cells[j].classList.add('flag')); led(cnt, 0); end('★'); }
      function flag(i) {
        if (has(i, 'open')) return;
        const on = cells[i].classList.toggle('flag');
        flags += on ? 1 : -1; led(cnt, M - flags);
        cells[i].setAttribute('aria-label', on ? 'Bandeira' : 'Fechada');
      }
      grid.addEventListener('click', e => {
        const c = e.target.closest('.ms-c');
        if (!c || over) return;
        const i = +c.dataset.i;
        if (flagMode.checked && !has(i, 'open')) return flag(i);
        if (!mines) plant(i);
        if (has(i, 'open')) { // número com as bandeiras certas em volta: abre o resto dos vizinhos
          const ns = nb(i);
          if (+c.dataset.n && +c.dataset.n === ns.filter(j => has(j, 'flag')).length) ns.forEach(j => { if (!over) reveal(j); });
          return;
        }
        reveal(i);
      });
      grid.addEventListener('contextmenu', e => {
        const c = e.target.closest('.ms-c');
        if (!c) return;
        e.preventDefault(); e.stopPropagation();
        if (!over) flag(+c.dataset.i);
      });
      grid.addEventListener('pointerdown', e => { if (!over && e.button === 0 && e.target.closest('.ms-c:not(.open)')) setFace('○'); });
      grid.addEventListener('pointerup', () => { if (!over) setFace('☺'); });
      grid.addEventListener('pointerleave', () => { if (!over) setFace('☺'); });
      face.addEventListener('click', reset);
      reset();
    }
  });
}

// Links Úteis: um bloco por site (nome, o que faz, link), agrupados por assunto
const LINKS = [
  ['Inspiração', [
    ['Behance', 'Vitrine de portfólios da Adobe, com projetos completos de marca, campanha e ilustração.', 'https://www.behance.net/'],
    ['Dribbble', 'Comunidade de designers com recortes de interface, ilustração, ícones e marcas.', 'https://dribbble.com/'],
    ['Pinterest', 'Painéis de referência visual para montar moodboards por tema.', 'https://www.pinterest.com/'],
    ['Savee', 'Moodboard limpo, sem anúncio, pra salvar e organizar referências.', 'https://savee.it/'],
    ['Awwwards', 'Premia os sites com melhor design e interação; ótimo pra referência de web.', 'https://www.awwwards.com/'],
    ['Fonts In Use', 'Arquivo de projetos reais mostrando qual fonte foi usada em cada peça.', 'https://fontsinuse.com/']]],
  ['Fontes', [
    ['Google Fonts', 'Fontes gratuitas e livres para web e impresso.', 'https://fonts.google.com/'],
    ['Fontshare', 'Fontes gratuitas de qualidade da Indian Type Foundry, liberadas pra uso comercial.', 'https://www.fontshare.com/'],
    ['Velvetyne', 'Fundição francesa de fontes livres e experimentais.', 'https://velvetyne.fr/'],
    ['Collletttivo', 'Coletivo italiano de tipógrafos com fontes de código aberto.', 'https://www.collletttivo.it/']]],
  ['Cores', [
    ['Coolors', 'Gera paletas de cor na hora e deixa travar as cores que você gostou.', 'https://coolors.co/'],
    ['Adobe Color', 'Roda de cores com harmonias e extração de paleta a partir de uma imagem.', 'https://color.adobe.com/'],
    ['Color Hunt', 'Paletas prontas escolhidas pela comunidade.', 'https://colorhunt.co/'],
    ['Happy Hues', 'Paletas mostradas aplicadas num site de exemplo, pra ver a cor em uso.', 'https://www.happyhues.co/']]],
  ['Imagens e Mockups', [
    ['Unsplash', 'Fotos gratuitas em alta resolução.', 'https://unsplash.com/'],
    ['Pexels', 'Fotos e vídeos gratuitos.', 'https://www.pexels.com/'],
    ['Pixabay', 'Fotos, vetores, ilustrações e vídeos gratuitos.', 'https://pixabay.com/pt/'],
    ['Nappy', 'Fotos gratuitas com foco em pessoas negras e pardas, ótimo pra representatividade.', 'https://nappy.co/'],
    ['Freepik', 'Vetores, PSDs, fotos e ícones, grátis e premium.', 'https://www.freepik.com/'],
    ['Mockups Design', 'Mockups gratuitos em PSD para apresentar marca e peças.', 'https://mockups-design.com/']]],
  ['Ícones e Recursos', [
    ['iconmonstr', 'Ícones simples e gratuitos em SVG, PNG e fonte.', 'https://iconmonstr.com/'],
    ['Nohat', 'Recursos gratuitos para designer: PNGs sem fundo, vetores, fontes e ícones.', 'https://nohat.cc/']]],
  ['Ferramentas', [
    ['Figma', 'Design de interface e protótipos colaborativos direto no navegador.', 'https://www.figma.com/'],
    ['remove.bg', 'Tira o fundo de uma foto automaticamente.', 'https://www.remove.bg/'],
    ['Squoosh', 'Comprime e converte imagens (WebP, AVIF) no próprio navegador.', 'https://squoosh.app/'],
    ['TinyPNG', 'Comprime PNG, JPG e WebP sem perda visível.', 'https://tinypng.com/'],
    ['SVGOMG', 'Limpa e otimiza arquivos SVG.', 'https://jakearchibald.github.io/svgomg/']]],
  ['Inteligência Artificial', [
    ['Claude', 'Assistente de IA da Anthropic para texto, código e análise.', 'https://claude.ai/'],
    ['ChatGPT', 'Assistente de IA da OpenAI.', 'https://chatgpt.com/'],
    ['Google Flow', 'Ferramenta do Google para criar vídeos com IA.', 'https://labs.google/fx/tools/flow'],
    ['Magnific', 'Aumenta e refina imagens com IA.', 'https://magnific.ai/']]]
];
function openLinks() {
  const host = u => new URL(u).hostname.replace(/^www\./, '') + new URL(u).pathname.replace(/\/$/, '');
  openWin('links', {
    title: 'Links Úteis', icon: 'link', w: 840, h: 620,
    status: `${LINKS.reduce((n, g) => n + g[1].length, 0)} sites · abrem numa aba nova`,
    build(body) {
      body.innerHTML = `<div class="pad">${LINKS.map(([cat, items], k) => `
        <div class="h-sec"${k ? ' style="margin-top:24px"' : ''}>${esc(cat)}</div>
        <div class="cards">${items.map(([n, d, u]) => `<article class="card link-card"><div class="card-h">${esc(n)}</div>
          <div class="card-body"><p>${esc(d)}</p><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(host(u))} ↗</a></div></article>`).join('')}</div>`).join('')}
      </div>`;
    }
  });
}

/* Paciência (Klondike, vira 1). Sem arrastar: tocar numa carta manda ela (e as de baixo) pro melhor lugar
   possível, primeiro a fundação, depois uma coluna; funciona igual no mouse e no dedo. */
function openPaciencia() {
  openWin('paciencia', {
    title: 'Paciência', icon: 'cards', w: 640, h: 560, status: '',
    build(body, w) {
      const SU = ['♠', '♥', '♦', '♣'], SN = ['espadas', 'copas', 'ouros', 'paus'], RK = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
      const red = s => s === 1 || s === 2;
      let stock, waste, found, tab, moves;
      body.innerHTML = '<div class="sol"></div>';
      const root = $('.sol', body), status = $('.win-status span', w.node);
      function deal() {
        const deck = [];
        for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) deck.push({ s, r, up: false });
        for (let i = deck.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; }
        tab = Array.from({ length: 7 }, (_, i) => deck.splice(0, i + 1));
        tab.forEach(c => { c[c.length - 1].up = true; });
        stock = deck; waste = []; found = [[], [], [], []]; moves = 0;
        render();
      }
      const card = (c, where, i, extra = '') => c.up
        ? `<button type="button" class="sc${red(c.s) ? ' red' : ''}" data-w="${where}" data-i="${i}" ${extra} aria-label="${RK[c.r]} de ${SN[c.s]}"><b>${RK[c.r]}</b><i>${SU[c.s]}</i><em>${SU[c.s]}</em></button>`
        : `<button type="button" class="sc back" data-w="${where}" data-i="${i}" ${extra} aria-label="Carta virada"></button>`;
      const slot = (where, label) => `<button type="button" class="sc slot" data-w="${where}" data-i="-1" aria-label="${label}"></button>`;
      function render() {
        const top = a => a[a.length - 1];
        root.innerHTML = `<div class="sol-top">
            <div class="pile">${stock.length ? card({ up: false }, 's', 0, `aria-label="Monte (${stock.length})"`) : slot('s', 'Monte vazio: virar o descarte')}</div>
            <div class="pile">${waste.length ? card(top(waste), 'w', waste.length - 1) : slot('w', 'Descarte vazio')}</div>
            <div class="pile gap"><button type="button" class="btn sol-new" data-new>Novo jogo</button></div>
            ${found.map((f, k) => `<div class="pile">${f.length ? card(top(f), 'f' + k, f.length - 1) : slot('f' + k, 'Fundação vazia')}</div>`).join('')}
          </div>
          <div class="sol-tab">${tab.map((col, k) => `<div class="col">${col.length ? col.map((c, i) => card(c, 't' + k, i, `style="--k:${i};--u:${col.slice(0, i).filter(x => x.up).length}"`)).join('') : slot('t' + k, 'Coluna vazia')}</div>`).join('')}</div>
          ${found.every(f => f.length === 13) ? `<div class="sol-win"><b>Você venceu! ★</b><span>${moves} jogadas</span><button type="button" class="btn" data-new>Jogar de novo</button></div>` : ''}`;
        status.textContent = `${moves} jogada(s) · ${stock.length} no monte`;
      }
      const pileOf = wh => wh === 's' ? stock : wh === 'w' ? waste : wh[0] === 'f' ? found[+wh[1]] : tab[+wh[1]];
      const canTab = (c, col) => { const t = col[col.length - 1]; return t ? t.up && red(t.s) !== red(c.s) && t.r === c.r + 1 : c.r === 13; };
      const canFound = (c, f) => { const t = f[f.length - 1]; return t ? t.s === c.s && c.r === t.r + 1 : c.r === 1; };
      function move(wh, i) {
        const pile = pileOf(wh), c = pile[i];
        if (i === pile.length - 1 && wh[0] !== 'f') {
          const f = found.find(f => canFound(c, f));
          if (f) { f.push(pile.pop()); return true; }
        }
        const others = tab.filter(col => col !== pile);
        const col = [...others.filter(x => x.length), ...others.filter(x => !x.length)].find(x => canTab(c, x));
        if (col) { col.push(...pile.splice(i)); return true; }
        return false;
      }
      root.addEventListener('click', e => {
        if (e.target.closest('[data-new]')) return deal();
        const b = e.target.closest('.sc');
        if (!b) return;
        const wh = b.dataset.w, i = +b.dataset.i, pile = pileOf(wh);
        let ok = false;
        if (wh === 's') {
          if (stock.length) { const c = stock.pop(); c.up = true; waste.push(c); }
          else { stock = waste.reverse().map(c => ({ ...c, up: false })); waste = []; }
          ok = true;
        } else if (i >= 0 && pile[i].up && (wh[0] === 't' || i === pile.length - 1)) ok = move(wh, i);
        else if (i >= 0 && wh[0] === 't' && i === pile.length - 1) { pile[i].up = true; ok = true; }
        if (!ok) { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; }
        tab.forEach(col => { if (col.length && !col[col.length - 1].up) col[col.length - 1].up = true; });
        moves++;
        render();
      });
      deal();
    }
  });
}

/* Atlas de Estilos Visuais: 751 estilos com exemplo e prompt pronto (dados em assets/atlas, gerados por
   site-os-fonte/atlas_export.py). O JSON (~300 KB comprimido) só baixa quando a janela abre. */
let atlasData = null;
// escolhas do prompt valem pra todos os estilos (igual ao atlas original); os traços ficam salvos no aparelho
const atlasPick = { ratio: 5, res: 1, notext: false, texto: '', extra: '', dir: {}, traits: (() => { try { return localStorage.getItem('atlasTraits') || ''; } catch (e) { return ''; } })() };
const ATLAS_ST = { 'Em alta': 'hot', Consolidado: 'ok', Nicho: 'niche', Saturado: 'sat' };
function openAtlas() {
  openWin('atlas', {
    title: 'Atlas de Estilos Visuais', icon: 'atlas', w: 960, h: 620, status: 'Carregando…',
    menu: ['Arquivo', 'Editar', 'Exibir', 'Favoritos', 'Ajuda'],
    async build(body, w) {
      body.innerHTML = '<div class="empty"><p>Carregando o atlas…</p></div>';
      const status = $('.win-status span', w.node);
      try {
        atlasData = atlasData || await fetch('assets/atlas/atlas.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
      } catch (e) {
        atlasData = null;
        body.innerHTML = '<div class="empty"><p>Não deu pra carregar o atlas. Feche e abra de novo.</p></div>';
        return;
      }
      const D = atlasData, byCat = {};
      D.styles.forEach(st => { (byCat[st.catId] = byCat[st.catId] || []).push(st); });
      const f = { cat: 'all', q: '', st: 'all' };
      let list = D.styles, cur = -1;
      const opt = (v, t, n) => `<option value="${v}">${esc(t)}${n != null ? ` (${n})` : ''}</option>`;
      const catOpts = opt('all', 'Todos os estilos', D.styles.length) + D.groups.map(g =>
        `<optgroup label="${esc(g.name)}">${opt('g:' + g.id, 'Tudo em ' + g.name, g.cats.reduce((n, c) => n + (byCat[c] || []).length, 0))}${g.cats.map(c => opt(c, D.cats[c], (byCat[c] || []).length)).join('')}</optgroup>`).join('');
      body.innerHTML = `<div class="atlas">
        <div class="toolbar"><div class="tb-row">
          <label class="at-search">${ico('atlas')}<input type="search" placeholder="Procurar estilo, técnica, cor…" aria-label="Procurar estilo"></label>
          <select class="at-cat" aria-label="Categoria">${catOpts}</select>
          <select class="at-stf" aria-label="Status"><option value="all">Todo status</option>${Object.keys(ATLAS_ST).map(k => `<option>${k}</option>`).join('')}</select>
        </div></div>
        <div class="at-main">
          <nav class="at-tree well" aria-label="Categorias">
            <button type="button" data-c="all">${ico('folderLogo')}<span class="lb">Todos os estilos</span><small>${D.styles.length}</small></button>
            ${D.groups.map(g => `<button type="button" class="g" data-c="g:${g.id}">${ico('folder')}<span class="lb">${esc(g.name)}</span></button>
              ${g.cats.map(c => `<button type="button" class="c" data-c="${c}">${ico('image')}<span class="lb">${esc(D.cats[c])}</span><small>${(byCat[c] || []).length}</small></button>`).join('')}`).join('')}
          </nav>
          <div class="at-view well">
            <div class="infobar"><i>i</i>Atlas que montei em 2026 para dirigir arte com IA: ${D.styles.length} estilos visuais, cada um com exemplo gerado e prompt pronto para o Google Flow (Nano Banana) e outros geradores.</div>
            <div class="at-grid"></div>
            <div class="at-detail" hidden></div>
          </div>
        </div></div>`;
      const grid = $('.at-grid', body), det = $('.at-detail', body), info = $('.infobar', body), search = $('.at-search input', body);
      const cat = $('.at-cat', body), stSel = $('.at-stf', body);
      function apply() {
        const g = f.cat.startsWith('g:') && D.groups.find(x => 'g:' + x.id === f.cat);
        const q = f.q.trim().toLowerCase();
        list = D.styles.filter(st => (f.cat === 'all' || (g ? g.cats.includes(st.catId) : st.catId === f.cat))
          && (f.st === 'all' || st.status === f.st)
          && (!q || [st.id, st.pt, st.en, st.syn, st.desc, st.sub, D.cats[st.catId]].join(' ').toLowerCase().includes(q)));
        grid.innerHTML = list.length ? list.map((st, i) => `<button type="button" class="at-card" data-i="${i}">
            <span class="at-img"><img src="assets/atlas/img/${st.id}.webp" alt="" loading="lazy" decoding="async"><b>${st.id}</b></span>
            <span class="at-name">${esc(st.pt)}</span><small>${esc(st.en)}</small>
            <span class="at-st ${ATLAS_ST[st.status] || ''}">${esc(st.status)}</span></button>`).join('')
          : '<div class="empty"><p>Nenhum estilo encontrado.</p></div>';
        $$('.at-tree button', body).forEach(b => b.classList.toggle('sel', b.dataset.c === f.cat));
        cat.value = f.cat;
        status.textContent = `${list.length} estilo(s)`;
        showGrid();
      }
      const showGrid = () => { det.hidden = true; grid.hidden = false; info.hidden = false; };
      const fmtText = () => `FINAL CANVAS (overrides any other aspect ratio, orientation or widescreen wording above): ${D.ratio[P.ratio][1]}; recompose the whole scene natively for this frame and fill the entire canvas edge to edge — no letterbox bars, no blurred or stretched side extensions, no picture-inside-a-picture, ${D.res[P.res][1]}, no watermark`;
      const P = atlasPick;
      const dirText = () => {
        const parts = D.dir.map(g => P.dir[g.key] != null ? g.opts[P.dir[g.key]][1] : null).filter(Boolean);
        return parts.length ? `SCENE DIRECTION (overrides any pose, expression, gaze, framing, location, lighting or outfit described above — the person's face, identity and hair stay exactly locked to the reference): ${parts.join('; ')}` : '';
      };
      // mesma montagem do atlas original: {formato} vira o enquadramento, a direção de cena entra antes da regra crítica,
      // os traços vão no começo e o {texto} no fim
      const prompt = st => {
        const slot = /\{texto\}/.test(st.base), fmt = fmtText();
        let out = st.base.replace(/\{formato\}/g, fmt).replace(/["“]?\{texto\}["”]?/g, 'the TEXT given at the very end of this prompt');
        const ins = [];
        if (P.extra.trim()) ins.push(`additional scene/wardrobe note (without altering face or hair): ${P.extra.trim()}`);
        if (dirText()) ins.push(dirText());
        if (P.traits.trim()) out = `IDENTITY NOTES written from the reference photo (every item must be visible in the result): ${P.traits.trim()}. ` + out;
        if (ins.length) {
          const add = ins.join(', '), m = out.match(/, CRITICAL (RULE|BALANCE):/), at = out.lastIndexOf(`, ${fmt}`);
          out = m ? out.slice(0, m.index) + `, ${add}` + out.slice(m.index) : at > 0 ? out.slice(0, at) + `, ${add}` + out.slice(at) : `${out}, ${add}`;
        }
        return out + (P.notext ? ' NO TEXT VERSION: ignore every mention of headline, title, lettering, caption, logo, label, price or website above; the image must contain no letters, numbers or logos at all, and those areas are filled with the artwork and background.'
          : slot ? ` TEXT TO WRITE ON THE IMAGE (replace with your own): "${P.texto.trim() || 'SEU TEXTO AQUI'}"` : '');
      };
      const sel = (key, items, val, none) => `<select data-o="${key}">${none ? `<option value="">${none}</option>` : ''}${items.map((r, k) => `<option value="${k}"${val === k ? ' selected' : ''}>${esc(r[0])}</option>`).join('')}</select>`;
      function show(i) {
        cur = (i + list.length) % list.length;
        const st = list[cur], slot = /\{texto\}/.test(st.base);
        const props = [['Luz', st.luz], ['Cor', st.cor], ['Textura', st.textura], ['Composição', st.composicao], ['Câmera', st.camera], ['Tipografia', st.tipografia], ['Uso', st.uso]];
        det.innerHTML = `<div class="at-nav"><button type="button" class="btn" data-back>◀ Voltar</button>
            <span>${cur + 1} / ${list.length}</span>
            <button type="button" class="btn" data-d="-1" aria-label="Estilo anterior">◀</button><button type="button" class="btn" data-d="1" aria-label="Próximo estilo">▶</button></div>
          <div class="at-hero"><img src="assets/atlas/img/${st.id}.webp" alt="Exemplo do estilo ${esc(st.pt)}">
            <div><span class="at-id">${st.id} · ${esc(D.cats[st.catId])}${st.sub ? ' · ' + esc(st.sub) : ''}</span>
              <h2>${esc(st.pt)}</h2><h3>${esc(st.en)}</h3>
              <span class="at-st ${ATLAS_ST[st.status] || ''}">${esc(st.status)}</span>
              <p>${esc(st.desc)}</p>
              ${st.syn ? `<p class="at-syn"><b>Também chamado de:</b> ${esc(st.syn)}</p>` : ''}</div></div>
          <table class="at-props">${props.filter(p => p[1]).map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join('')}</table>
          ${st.ref ? `<p><a href="${esc(st.ref)}" target="_blank" rel="noopener">Referência da tendência ↗</a></p>` : ''}
          <fieldset class="at-prompt"><legend>Prompt pronto</legend>
            <div class="at-opts">
              <label>Proporção ${sel('ratio', D.ratio, P.ratio)}</label>
              <label>Qualidade ${sel('res', D.res, P.res)}</label>
              <label class="chk"><input type="checkbox" data-o="notext"${P.notext ? ' checked' : ''}> Sem texto na imagem</label>
              ${slot ? `<label class="txt">Texto <input type="text" data-o="texto" placeholder="SEU TEXTO AQUI" value="${esc(P.texto)}"></label>` : ''}
            </div>
            <details class="at-dir"${D.dir.some(g => P.dir[g.key] != null) || P.extra || P.traits ? ' open' : ''}><summary>Personalizar: pose, fundo, cenário e traços</summary>
              <div class="at-dir-bar"><span>Direção de cena (vale pra todos os estilos)</span>
                <button type="button" class="btn" data-dirx="rand">Aleatório</button><button type="button" class="btn" data-dirx="clear">Limpar</button></div>
              <div class="at-dir-grid">${D.dir.map(g => `<label>${esc(g.label)} ${sel('d:' + g.key, g.opts, P.dir[g.key], '— como no estilo —')}</label>`).join('')}</div>
              <label class="at-wide">Detalhe extra (opcional, em inglês) <input type="text" data-o="extra" placeholder="Ex: wearing a red leather jacket" value="${esc(P.extra)}"></label>
              <div class="at-wide"><div class="at-dir-bar"><span>Traços da pessoa (deixa a semelhança muito melhor com 1 foto só)</span><button type="button" class="btn" data-copy="analysis">Copiar prompt de análise</button></div>
                <small>1) Copie o prompt de análise e cole no Gemini ou no ChatGPT junto com a sua foto. 2) Cole a resposta aqui. Fica salvo só neste aparelho e entra no começo de todos os prompts.</small>
                <textarea rows="3" data-o="traits" placeholder="Ex: man, about 28, light olive skin, oval face, thick dark curly hair, short beard...">${esc(P.traits)}</textarea></div>
            </details>
            <textarea readonly rows="7" aria-label="Prompt"></textarea>
            <div class="at-copy"><button type="button" class="btn orange" data-copy="base">Copiar prompt</button>
              ${st.neg ? '<button type="button" class="btn" data-copy="neg">Copiar prompt negativo</button>' : ''}
              <small>A foto de referência vai junto no gerador; o prompt preserva rosto e cabelo.</small></div>
          </fieldset>`;
        const ta = $('textarea[aria-label="Prompt"]', det);
        const upd = () => { ta.value = prompt(st); };
        det.oninput = e => {
          const k = e.target.dataset.o; if (!k) return;
          const v = e.target.value;
          if (k.startsWith('d:')) { if (v === '') delete P.dir[k.slice(2)]; else P.dir[k.slice(2)] = +v; }
          else if (k === 'notext') P.notext = e.target.checked;
          else if (k === 'ratio' || k === 'res') P[k] = +v;
          else { P[k] = v; if (k === 'traits') try { localStorage.setItem('atlasTraits', v); } catch (err) {} }
          upd();
        };
        upd();
        grid.hidden = true; info.hidden = true; det.hidden = false; det.scrollTop = 0;
        $('.at-view', body).scrollTop = 0;
      }
      const copy = async (text, b) => {
        try { await navigator.clipboard.writeText(text); }
        catch (e) { const t = el('<textarea></textarea>'); t.value = text; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
        const old = b.textContent; b.textContent = 'Copiado! ✓'; setTimeout(() => { b.textContent = old; }, 1500);
      };
      grid.addEventListener('click', e => { const c = e.target.closest('.at-card'); if (c) show(+c.dataset.i); });
      det.addEventListener('click', e => {
        if (e.target.closest('[data-back]')) return showGrid();
        const d = e.target.closest('[data-d]'); if (d) return show(cur + +d.dataset.d);
        const x = e.target.closest('[data-dirx]');
        if (x) { // aleatório sorteia só expressão, rosto, olhar, pose e câmera, igual ao original
          P.dir = {};
          if (x.dataset.dirx === 'rand') D.dir.filter(g => ['expr', 'dir', 'gaze', 'pose', 'cam'].includes(g.key)).forEach(g => { P.dir[g.key] = Math.floor(Math.random() * g.opts.length); });
          D.dir.forEach(g => { $(`[data-o="d:${g.key}"]`, det).value = P.dir[g.key] ?? ''; });
          $('textarea[aria-label="Prompt"]', det).value = prompt(list[cur]);
          return;
        }
        const c = e.target.closest('[data-copy]');
        if (c) copy(c.dataset.copy === 'neg' ? list[cur].neg : c.dataset.copy === 'analysis' ? D.analysis : $('textarea[aria-label="Prompt"]', det).value, c);
      });
      $('.at-tree', body).addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { f.cat = b.dataset.c; apply(); } });
      cat.addEventListener('change', () => { f.cat = cat.value; apply(); });
      stSel.addEventListener('change', () => { f.st = stSel.value; apply(); });
      let qt = 0;
      search.addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => { f.q = search.value; apply(); }, 200); });
      apply();
    }
  });
}

function openCurriculo() {
  openWin('curriculo', {
    title: 'Currículo.pdf', icon: 'cv', w: 460, h: 260, dialog: true,
    build(body, w) {
      body.innerHTML = `<div class="tipwin"><div class="well">${ico('cv', 48)}<p><b>Currículo — Victor Nascimento Barbosa</b><br>Diretor de Arte e Designer Gráfico em Salvador, BA. PDF de 2 páginas com experiência, projetos, competências e contato.</p></div>
        <div class="actions"><a class="btn orange" href="${CV_PDF}" download>Baixar PDF</a><a class="btn" href="${CV_PDF}" target="_blank" rel="noopener">Abrir</a><button type="button" class="btn" data-x>Fechar</button></div></div>`;
      $('[data-x]', body).addEventListener('click', () => closeWin(w));
    }
  });
}
function openEmpty(id, title, icon, msg) {
  openWin(id, {
    title, icon, w: 420, h: 280, status: '0 objeto(s)',
    build(body) { body.innerHTML = `<div class="well empty">${ico(icon, 48)}<p>${esc(msg)}</p></div>`; }
  });
}
function openLixeira() { openEmpty('lixeira', 'Lixeira', 'trash', 'A Lixeira está vazia.'); }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (b) { openApp(b.dataset.open); if (b.closest('.welcome')) { const w = wins.get('welcome'); if (w) closeWin(w); } }
});

/* ================= PAPEL DE PAREDE =================
   Linhas horizontais. No fundo, sobem numa "montanha" colorida sob o mouse;
   sobre um ícone, as linhas mais próximas abrem e contornam o ícone. */

(() => {
  const cv = $('#wallpaper'), g = cv.getContext('2d');
  const S = 2;                        // 1 px do canvas = 2 px de tela (pixel duro)
  const GAP = 6, SIG = 50, PEAK = 30; // espaço entre linhas, largura e altura da montanha (px do canvas)
  const BG = '#237a74', LINE = '#1d6964';
  const TONES = [[3, '#2f9188'], [7, '#5cc4b4'], [13, '#f6c945'], [19, '#ef8a3c'], [25, '#e0566b']];
  const st = { mx: 0, my: 0, tmx: 0, tmy: 0, aM: 0, tM: 0, ix: 0, iy: 0, irx: 1, iry: 1, tix: 0, tiy: 0, tirx: 1, tiry: 1, aI: 0, tI: 0 };
  let W = 0, H = 0, raf = 0;
  const tone = h => { let c = LINE; for (const [t, col] of TONES) if (h >= t) c = col; return c; };

  function draw() {
    const { mx, my, aM, ix, iy, irx, iry, aI } = st;
    g.fillStyle = BG; g.fillRect(0, 0, W, H);
    const onM = aM > 0.005, onI = aI > 0.005;
    let xa = W, xb = 0;
    if (onM) { xa = Math.min(xa, mx - SIG * 3); xb = Math.max(xb, mx + SIG * 3); }
    if (onI) { xa = Math.min(xa, ix - irx); xb = Math.max(xb, ix + irx); }
    xa = Math.max(0, Math.floor(xa)); xb = Math.min(W, Math.ceil(xb));
    // de cima pra baixo: linha levantada apaga as de trás (relevo)
    for (let y = GAP; y < H + PEAK; y += GAP) {
      g.fillStyle = LINE;
      if (xa >= xb) { g.fillRect(0, y, W, 1); continue; }
      g.fillRect(0, y, xa, 1); g.fillRect(xb, y, W - xb, 1);
      const dyM = y - my, fM = onM && Math.abs(dyM) < SIG * 3 ? Math.exp(-dyM * dyM / (2 * SIG * SIG)) * PEAK * aM : 0;
      let prev = null;
      for (let x = xa; x < xb; x++) {
        let ny = y;
        if (fM) { const dx = x - mx; ny -= fM * Math.exp(-dx * dx / (2 * SIG * SIG)); }
        if (onI) {
          const ex = (x - ix) / irx;
          if (Math.abs(ex) < 1) {
            // empurra a linha pra borda de uma elipse em volta do ícone; quanto mais perto, mais empurra
            const b = iry * Math.sqrt(1 - ex * ex), dy = y - iy, s = dy < 0 ? -1 : 1, t = Math.abs(dy);
            ny += (iy + s * (t + b * Math.exp(-t / b)) - y) * aI;
          }
        }
        const yy = Math.round(ny), lift = y - yy;
        if (lift > 0) { g.fillStyle = BG; g.fillRect(x, yy + 1, 1, lift); }
        g.fillStyle = tone(Math.abs(lift));
        if (prev !== null && Math.abs(yy - prev) > 1) g.fillRect(x, Math.min(yy, prev) + 1, 1, Math.abs(yy - prev) - 1);
        g.fillRect(x, yy, 1, 1);
        prev = yy;
      }
    }
  }
  function tick() {
    const s = st, e = 0.2, a = 0.08;
    s.mx += (s.tmx - s.mx) * e; s.my += (s.tmy - s.my) * e; s.aM += (s.tM - s.aM) * a;
    s.ix += (s.tix - s.ix) * e; s.iy += (s.tiy - s.iy) * e; s.irx += (s.tirx - s.irx) * e; s.iry += (s.tiry - s.iry) * e; s.aI += (s.tI - s.aI) * a;
    const settled = Math.abs(s.tM - s.aM) < 0.004 && Math.abs(s.tI - s.aI) < 0.004
      && Math.abs(s.tmx - s.mx) + Math.abs(s.tmy - s.my) + Math.abs(s.tix - s.ix) + Math.abs(s.tiy - s.iy) < 0.6;
    if (settled) { s.aM = s.tM; s.aI = s.tI; }
    draw();
    raf = settled ? 0 : requestAnimationFrame(tick);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const size = () => { W = cv.width = Math.ceil(desk.clientWidth / S); H = cv.height = Math.ceil(desk.clientHeight / S); draw(); };

  desk.addEventListener('pointermove', e => {
    const r = desk.getBoundingClientRect(), icon = e.target.closest('.dicon');
    st.tmx = (e.clientX - r.left) / S; st.tmy = (e.clientY - r.top) / S;
    if (st.aM < 0.02) { st.mx = st.tmx; st.my = st.tmy; } // nasce onde o mouse está
    if (icon) {
      const b = icon.getBoundingClientRect();
      st.tix = (b.left + b.width / 2 - r.left) / S; st.tiy = (b.top + b.height / 2 - r.top) / S;
      st.tirx = b.width / 2 / S * 1.5 + 4; st.tiry = b.height / 2 / S * 1.3 + 3;
      if (st.aI < 0.02) { st.ix = st.tix; st.iy = st.tiy; st.irx = st.tirx; st.iry = st.tiry; }
      st.tI = 1; st.tM = 0;
    } else {
      st.tI = 0;
      st.tM = e.target.closest('.win') ? 0 : 1; // sobre janela a montanha baixa
    }
    kick();
  });
  desk.addEventListener('pointerleave', () => { st.tM = 0; st.tI = 0; kick(); });
  addEventListener('resize', size);
  size();
})();

/* ================= ÍCONES DO DESKTOP ================= */

const DESK = ['projetos', 'sobre', 'competencias', 'experiencia', 'contato', 'curriculo', 'musica', 'lixeira', 'vaultmatch'];
const vmSpot = Math.random(); // o vaultmatch.rmvb cai num lugar sorteado a cada visita
const iconsEl = $('#icons');
DESK.forEach(id => {
  const a = APPS[id];
  const b = el(`<button type="button" class="dicon" data-id="${id}">${ico(a.icon, 48)}<span>${esc(a.label)}</span></button>`);
  b.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.stopPropagation();
    closeMenus();
    $$('.dicon.sel').forEach(x => x !== b && x.classList.remove('sel'));
    b.classList.add('sel');
    const ox = b.offsetLeft, oy = b.offsetTop;
    let moved = false;
    drag(b, e, (dx, dy) => {
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true; b.dataset.placed = '1'; b.classList.add('dragging');
      b.style.left = clamp(ox + dx, 0, desk.clientWidth - b.offsetWidth) + 'px';
      b.style.top = clamp(oy + dy, 0, desk.clientHeight - b.offsetHeight) + 'px';
    }, ev => {
      b.classList.remove('dragging');
      if (!moved && ev.type === 'pointerup') openApp(id); // um clique abre; arrastar só move
    });
  });
  b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openApp(id); } });
  iconsEl.append(b);
});

/* post-it de contato: widget fixo no canto da área de trabalho, arrastável pela barra */
const note = el(`<aside class="postit" aria-label="Contato rápido">
  <div class="pi-bar"><span>Contato</span><button type="button" class="pi-min" aria-label="Recolher post-it" aria-expanded="true">–</button></div>
  <div class="pi-body"><b>Victor Nascimento</b><small>Diretor de Arte · Salvador, BA</small><ul>
    <li><a class="pi-wa" target="_blank" rel="noopener"><i class="badge wa">WA</i><span></span></a></li>
    <li><a class="pi-mail"><i class="badge em">@</i><span></span></a></li>
    <li><a href="https://linkedin.com/in/bnvictor/" target="_blank" rel="noopener"><i class="badge li">in</i><span>in/bnvictor</span></a></li>
    <li><a href="https://be.net/bnvictor" target="_blank" rel="noopener"><i class="badge be">Bē</i><span>be.net/bnvictor</span></a></li>
    <li><a href="${CV_PDF}" download><i class="badge cv">CV</i><span>Baixar currículo</span></a></li>
  </ul></div></aside>`);
{
  const ph = getPh(), em = getEm(), wa = $('.pi-wa', note), mail = $('.pi-mail', note);
  wa.href = 'https://wa.me/' + ph; $('span', wa).textContent = fmtPh(ph);
  mail.href = 'mailto:' + em; $('span', mail).innerHTML = esc(em).replace('@', '<wbr>@');
  const min = $('.pi-min', note);
  min.addEventListener('click', () => {
    const m = note.classList.toggle('min');
    min.textContent = m ? '+' : '–'; min.setAttribute('aria-expanded', !m);
    min.setAttribute('aria-label', m ? 'Abrir post-it' : 'Recolher post-it');
  });
  $('.pi-bar', note).addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button')) return;
    closeMenus();
    const ox = note.offsetLeft, oy = note.offsetTop;
    drag(e.currentTarget, e, (dx, dy) => {
      note.dataset.placed = '1'; note.style.right = 'auto';
      note.style.left = clamp(ox + dx, 0, desk.clientWidth - note.offsetWidth) + 'px';
      note.style.top = clamp(oy + dy, 0, desk.clientHeight - note.offsetHeight) + 'px';
    });
  });
  desk.insertBefore(note, $('#windows'));
}

function layoutIcons(force) {
  const icons = $$('.dicon'), H = desk.clientHeight, W = desk.clientWidth;
  const mobile = isMobile(), cellW = mobile ? 88 : 100, cellH = mobile ? 96 : 100;
  const perCol = Math.max(1, Math.floor((H - 12) / cellH)), perRow = Math.max(1, Math.floor((W - 8) / cellW));
  const vm = icons.find(b => b.dataset.id === 'vaultmatch'), grid = icons.filter(b => b !== vm);
  // no celular entra no meio da grade (o post-it fica abaixo de tudo)
  if (mobile) grid.splice(vmSpot * (grid.length + 1) | 0, 0, vm);
  else if (!vm.dataset.placed || force) { // no computador, uma casa livre fora das colunas dos outros e do post-it
    delete vm.dataset.placed;
    const first = Math.ceil(grid.length / perCol), cols = Math.max(1, Math.floor((W - 270) / cellW) - first);
    const col = first + (vmSpot * cols | 0), row = (vmSpot * 997 % 1) * perCol | 0;
    vm.style.left = Math.min(10 + col * cellW, W - cellW) + 'px';
    vm.style.top = 10 + row * cellH + 'px';
  }
  (mobile ? grid : icons).forEach((b, i) => {
    if (b.dataset.placed && !force) { // ícone arrastado: só garante que continua na tela
      b.style.left = clamp(b.offsetLeft, 0, W - b.offsetWidth) + 'px';
      b.style.top = clamp(b.offsetTop, 0, H - b.offsetHeight) + 'px';
      return;
    }
    delete b.dataset.placed;
    if (!mobile && b === vm) return;
    const col = mobile ? i % perRow : Math.floor(i / perCol), row = mobile ? Math.floor(i / perRow) : i % perCol;
    b.style.left = (mobile ? 4 : 10) + col * cellW + 'px';
    b.style.top = 10 + row * cellH + 'px';
  });
  if (note.dataset.placed) { // arrastado: só garante que continua na tela
    note.style.left = clamp(note.offsetLeft, 0, W - note.offsetWidth) + 'px';
    note.style.top = clamp(note.offsetTop, 0, H - note.offsetHeight) + 'px';
  } else note.style.top = (mobile ? Math.max(...icons.map(b => b.offsetTop + b.offsetHeight)) + 14 : 12) + 'px'; // no celular, abaixo dos ícones
}
layoutIcons();

// seleção por retângulo (lasso) no fundo da área de trabalho
const lasso = $('#lasso');
desk.addEventListener('pointerdown', e => {
  if (e.target !== desk && e.target !== iconsEl && !e.target.closest('#wallpaper')) return;
  closeMenus();
  $$('.dicon.sel').forEach(x => x.classList.remove('sel'));
  if (e.button !== 0 || e.pointerType !== 'mouse') return;
  const r = desk.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top;
  drag(desk, e, (dx, dy) => {
    const x = Math.min(sx, sx + dx), y = Math.min(sy, sy + dy), w = Math.abs(dx), h = Math.abs(dy);
    Object.assign(lasso.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    lasso.hidden = false;
    $$('.dicon').forEach(b => {
      const hit = b.offsetLeft < x + w && b.offsetLeft + b.offsetWidth > x && b.offsetTop < y + h && b.offsetTop + b.offsetHeight > y;
      b.classList.toggle('sel', hit);
    });
  }, () => { lasso.hidden = true; });
});

/* ================= MENU INICIAR ================= */

const startBtn = $('#startbtn'), startMenu = $('#startmenu'), smList = $('.sm-list', startMenu);
const SM_HINT = { projetos: 'Portfólio e marcas atendidas', sobre: 'Quem sou eu, no Paint', competencias: 'O que eu faço e ferramentas', experiencia: 'Carreira, clientes e formação', contato: 'Behance, LinkedIn, WhatsApp', curriculo: 'Baixar em PDF', musica: 'Playlist do Victor no Spotify' };
smList.innerHTML = Object.keys(SM_HINT).map(id =>
  `<li><button type="button" class="sm-item" role="menuitem" data-open="${id}">${ico(APPS[id].icon, 32)}<span><b>${esc(APPS[id].label)}</b><small>${SM_HINT[id]}</small></span></button></li>`).join('')
  + `<li class="sm-sep" role="separator"></li>
  <li class="has-sub"><button type="button" class="sm-item" role="menuitem" aria-haspopup="true" aria-expanded="false" id="sm-cat">${ico('folderGray', 32)}<span><b>Categorias</b></span><span class="arrow">▶</span></button>
    <ul class="sm-sub" role="menu">${['atlas', 'paint', 'paciencia', 'minas', 'links'].map(id =>
      `<li><button type="button" class="sm-item" role="menuitem" data-open="${id}">${ico(APPS[id].icon, 20)}<span>${esc(APPS[id].label)}</span></button></li>`).join('')}</ul></li>
  <li class="sm-sep" role="separator"></li>
  <li><button type="button" class="sm-item" role="menuitem" id="sm-off">${ico('power', 32)}<span><b>Desligar...</b></span></button></li>`;

const catLi = $('.has-sub', smList), catBtn = $('#sm-cat');
const setCat = open => { catLi.classList.toggle('open', open); catBtn.setAttribute('aria-expanded', open); };
// só mouse abre/fecha por passar por cima; no toque, o toque também dispara "entrou" e o clique logo fecharia
catLi.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setCat(true); });
catLi.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setCat(false); });
catBtn.addEventListener('click', e => setCat(e.pointerType === 'mouse' || !catLi.classList.contains('open')));

function toggleStart(open = startMenu.hidden) {
  startMenu.hidden = !open;
  startBtn.setAttribute('aria-expanded', open);
  if (!open) setCat(false);
  else $('.sm-item', startMenu).focus({ preventScroll: true });
}
startBtn.addEventListener('click', () => { $('#clockpop').hidden = true; toggleStart(); });
startMenu.addEventListener('click', e => {
  const b = e.target.closest('.sm-item, #sm-off');
  if (!b || b === catBtn) return;
  if (b.dataset.empty) openEmpty('vazio-' + b.dataset.empty, '(vazio)', 'folderGray', 'Esta pasta está vazia.');
  if (b.id === 'sm-off') shutdown();
  toggleStart(false);
});

function closeMenus() {
  if (!startMenu.hidden) toggleStart(false);
  $('#ctxmenu').hidden = true;
  $('#clockpop').hidden = true;
}
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('#startmenu, #startbtn')) { if (!startMenu.hidden) toggleStart(false); }
  if (!e.target.closest('#ctxmenu')) $('#ctxmenu').hidden = true;
  if (!e.target.closest('#clockpop, #tray')) $('#clockpop').hidden = true;
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const was = !startMenu.hidden; closeMenus(); if (was) startBtn.focus(); } });

/* ================= RELÓGIO (hora do computador de quem visita) ================= */

const clockEl = $('#clock'), clockPop = $('#clockpop');
function tick() {
  const d = new Date();
  clockEl.textContent = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  clockEl.dateTime = d.toISOString();
  $('#tray').title = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  if (!clockPop.hidden) renderClock(d);
}
function renderClock(d) {
  const y = d.getFullYear(), m = d.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  let cal = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(x => `<b>${x}</b>`).join('') + '<span></span>'.repeat(first);
  for (let i = 1; i <= days; i++) cal += `<span${i === d.getDate() ? ' class="today"' : ''}>${i}</span>`;
  clockPop.innerHTML = `<div class="big">${d.toLocaleTimeString('pt-BR')}</div>
    <div class="date">${d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>
    <div class="cal">${cal}</div>`;
}
$('#tray').addEventListener('click', () => {
  if (!startMenu.hidden) toggleStart(false);
  clockPop.hidden = !clockPop.hidden;
  if (!clockPop.hidden) renderClock(new Date());
});
tick();
setTimeout(() => { tick(); setInterval(tick, 1000); }, 1000 - Date.now() % 1000); // alinha com a virada do segundo

/* ================= MENU DE CONTEXTO + PROTEÇÃO DE IMAGEM ================= */

const ctx = $('#ctxmenu');
ctx.innerHTML = `<button type="button" data-open="projetos"><b>Abrir Projetos</b></button><hr><button type="button" data-a="arrange">Organizar ícones</button><button type="button" data-a="refresh">Atualizar</button><hr><button type="button" data-open="welcome">Sobre este site</button>`;
// ícones fixos do HTML (botão Iniciar, bandeja)
$$('[data-ico]').forEach(s => { s.outerHTML = ico(s.dataset.ico, s.className === 'ico20' ? 20 : 16); });
ctx.addEventListener('click', e => {
  const a = e.target.closest('button')?.dataset.a;
  if (a === 'arrange') layoutIcons(true);
  if (a === 'refresh') { iconsEl.style.visibility = 'hidden'; setTimeout(() => { iconsEl.style.visibility = ''; }, 150); }
  ctx.hidden = true;
});
document.addEventListener('contextmenu', e => {
  if (e.target.closest('img')) { e.preventDefault(); return; }
  if (e.target === desk || e.target === iconsEl || e.target.closest('#wallpaper')) {
    e.preventDefault();
    closeMenus();
    ctx.hidden = false;
    ctx.style.left = Math.min(e.clientX, innerWidth - ctx.offsetWidth - 4) + 'px';
    ctx.style.top = Math.min(e.clientY, innerHeight - ctx.offsetHeight - 4) + 'px';
  }
});
document.addEventListener('dragstart', e => { if (e.target.closest && e.target.closest('img')) e.preventDefault(); });

/* ================= DESLIGAR ================= */

function shutdown() {
  for (const w of [...wins.values()]) closeWin(w);
  $('#shutdown').hidden = false;
  $('#reboot').focus();
}
$('#reboot').addEventListener('click', () => {
  $('#shutdown').hidden = true;
  layoutIcons(true);
  runBoot().then(openWelcome);
});

/* ================= RESPONSIVO ================= */

addEventListener('resize', () => {
  layoutIcons();
  for (const w of wins.values()) {
    if (isMobile() && !w.o.dialog) w.node.classList.add('max');
    const n = w.node;
    if (!n.classList.contains('max')) {
      if (n.offsetWidth > desk.clientWidth) n.style.width = desk.clientWidth + 'px';
      if (n.offsetHeight > desk.clientHeight) n.style.height = desk.clientHeight + 'px';
    }
    n.style.left = clamp(n.offsetLeft, 0, Math.max(0, desk.clientWidth - n.offsetWidth)) + 'px'; // navegador encolheu: janela volta inteira pra tela
    n.style.top = clamp(n.offsetTop, 0, Math.max(0, desk.clientHeight - n.offsetHeight)) + 'px';
  }
  syncMax();
});

/* ================= ASCII: boot (BIOS) + janela de boas-vindas =================
   Boot: linhas de BIOS que "decodificam" e entram sozinhas no desktop (clique/tecla acelera).
   Boas-vindas: nome em ASCII girando em 3D, retrato em ASCII gerado da foto, cargo trocando e a apresentação. */

const NOISE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=?<>[]{}/|!';
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// texto surge embaralhado e vai se formando; stop() = pular pro final
function decode(node, text, dur, stop = () => false) {
  return new Promise(res => {
    if (reduceMotion() || stop()) { node.textContent = text; return res(); }
    const t0 = performance.now();
    (function f(now) {
      const k = Math.min(1, (now - t0) / dur), n = Math.floor(text.length * k);
      let s = text.slice(0, n);
      for (let i = n; i < text.length; i++) { const ch = text[i]; s += ch === ' ' || ch === '\n' ? ch : NOISE[Math.random() * NOISE.length | 0]; }
      node.textContent = s;
      if (k < 1 && !stop() && node.isConnected) requestAnimationFrame(f); else { node.textContent = text; res(); }
    })(t0);
  });
}

// fonte bitmap 5x7 só com as letras do nome
const FONT = {
  V: ['#...#', '#...#', '#...#', '#...#', '.#.#.', '.#.#.', '..#..'],
  I: ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'],
  C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#.#.#', '#..##', '#...#', '#...#'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####']
};
// "VICTOR" sobre "NASCIMENTO" numa grade de pixels (1 = aceso)
const NAME = (() => {
  const lines = ['VICTOR', 'NASCIMENTO'].map(w => Array.from({ length: 7 }, (_, r) => w.split('').map(ch => FONT[ch][r]).join('.')));
  const W = Math.max(...lines.map(l => l[0].length)), H = 16;
  const grid = Array.from({ length: H }, () => new Uint8Array(W));
  lines.forEach((l, li) => {
    const off = (W - l[0].length) >> 1;
    l.forEach((row, r) => [...row].forEach((c, x) => { if (c === '#') grid[li * 9 + r][off + x] = 1; }));
  });
  return { W, H, grid, cols: Math.round(W * 2 * 1.12), rows: Math.round(H * 1.3) };
})();

// placa com o nome girando no eixo vertical (ângulo a), com perspectiva; o verso também lê certo
function spinFrame(a) {
  const { W, H, grid, cols, rows } = NAME, ca = Math.cos(a), sa = Math.sin(a), D = 0.45;
  const ramp = ':-=+*#%@', lit = Math.abs(ca);
  let out = '';
  for (let j = 0; j < rows; j++) {
    const v = ((j + 0.5) / rows * 2 - 1) * 1.3;
    for (let i = 0; i < cols; i++) {
      const u = ((i + 0.5) / cols * 2 - 1) * 1.12, den = ca - u * sa * D;
      let ch = ' ';
      if (Math.abs(den) > 0.03) {
        let s = u / den;
        const y = v * (1 + s * sa * D);
        if (Math.abs(s) < 1 && Math.abs(y) < 1) {
          if (ca < 0) s = -s;
          const gx = (s + 1) / 2 * W | 0, gy = (y + 1) / 2 * H | 0;
          if (grid[gy][gx]) ch = ramp[Math.round((0.25 + 0.75 * lit) * (ramp.length - 1))];
        }
      }
      out += ch;
    }
    out += '\n';
  }
  return out;
}
console.assert(spinFrame(0).includes('@') && spinFrame(0).split('\n').length === NAME.rows + 1, 'spinFrame');

const PORTRAITS = {};
// retrato-ascii.png já vem com os tons ajustados (site-os-fonte/foto/preparar_retrato.py), mesmo enquadramento de retrato.webp
const FACE_COLS = () => isMobile() ? 52 : 74;
async function asciiPortrait(cols) {
  if (PORTRAITS[cols] != null) return PORTRAITS[cols];
  const img = new Image();
  img.src = 'assets/foto/retrato-ascii.png';
  try { await img.decode(); } catch (e) { return ''; }
  const rows = Math.round(cols * img.height / img.width * 0.6); // Courier: célula 0,6 de largura por 1 de altura
  const c = document.createElement('canvas'); c.width = cols; c.height = rows;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, cols, rows);
  let d;
  try { d = g.getImageData(0, 0, cols, rows).data; } catch (e) { return ''; } // file:// bloqueia leitura
  const ramp = ' .,:;-=+*#%@';
  let out = '';
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      out += d[i + 3] < 90 ? ' ' : ramp[1 + Math.round(d[i] / 255 * (ramp.length - 2))];
    }
    out += '\n';
  }
  return (PORTRAITS[cols] = out.replace(/\n$/, ''));
}

async function runBoot() {
  const box = $('#boot');
  box.hidden = false;
  box.innerHTML = '<div class="boot-in"><div id="boot-log"></div></div>';
  let skip = false;
  const onSkip = e => { if (e.type !== 'keydown' || !['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(e.key)) skip = true; };
  box.addEventListener('pointerdown', onSkip);
  addEventListener('keydown', onSkip);
  const wait = ms => new Promise(r => { const t0 = performance.now(); (function f() { skip || reduceMotion() || performance.now() - t0 >= ms ? r() : setTimeout(f, 30); })(); });
  const BIOS = [
    'Portfólio Online BIOS v1.0  (C) 2026 Victor Nascimento Barbosa',
    'Teste de memória ............ 640K OK',
    'Detectando criatividade ..... OK',
    `Carregando portfólio ........ ${PROJECTS.reduce((n, p) => n + p.n, 0)} peças, ${LOGOS.length} marcas OK`,
    'Iniciando Portfólio Online...'
  ];
  asciiPortrait(FACE_COLS()); // já deixa o retrato pronto pra janela de boas-vindas
  for (const t of BIOS) { const div = document.createElement('div'); $('#boot-log', box).append(div); await decode(div, t, 260, () => skip); await wait(90); }
  await wait(600);
  box.removeEventListener('pointerdown', onSkip);
  removeEventListener('keydown', onSkip);
  box.classList.add('out');
  await new Promise(r => setTimeout(r, reduceMotion() ? 0 : 350));
  box.hidden = true; box.classList.remove('out'); box.innerHTML = '';
}

function openWelcome() {
  const touch = matchMedia('(pointer: coarse)').matches, mobile = isMobile();
  openWin('welcome', {
    title: 'Bem-vindo ao Portfólio Online', icon: 'computer', w: 820, h: Math.min(620, desk.clientHeight - 24), dialog: !mobile,
    build(body, w) {
      body.innerHTML = `<div class="welcome">
        <div class="w-screen">
          <pre class="w-name" role="img" aria-label="Victor Nascimento"></pre>
          <div class="w-grid">
            <div class="w-facebox"><pre class="w-face" aria-hidden="true"></pre><img class="w-photo" src="assets/foto/retrato.webp" alt="Foto de Victor Nascimento Barbosa" draggable="false"></div>
            <div class="w-text">
              <div class="w-role">&gt; <span></span><i class="cursor">_</i></div>
              <p class="w-p"></p><p class="w-p"></p>
              <p class="w-help"></p>
            </div>
          </div>
        </div>
        <div class="actions"><span class="copy">© ${new Date().getFullYear()} Victor Nascimento Barbosa · <a href="simples.html">Ver versão simples</a></span>
          <button type="button" class="btn orange" data-open="projetos">Ver projetos</button><button type="button" class="btn teal" data-open="sobre">Sobre mim</button><a class="btn" href="${CV_PDF}" download>Baixar currículo</a><button type="button" class="btn" data-x>Fechar</button></div>
      </div>`;
      $('[data-x]', body).addEventListener('click', () => closeWin(w));
      const scr = $('.w-screen', body), name = $('.w-name', body), face = $('.w-face', body);
      const alive = () => name.isConnected;

      // fonte de cada bloco ASCII ajustada pra caber na largura da tela preta
      const fit = () => {
        const cw = scr.clientWidth - 24, narrow = cw < 520;
        name.style.fontSize = Math.min(9, cw / (NAME.cols * 0.61)) + 'px';
        const lines = face.textContent.split('\n'), fc = Math.max(1, ...lines.map(l => l.length));
        // no desktop o retrato tem que caber na altura que sobra embaixo do nome (sem rolar a tela)
        const tall = narrow ? Infinity : (scr.clientHeight - 24 - name.offsetHeight - 12) / lines.length;
        face.style.fontSize = Math.max(3, Math.min(8, cw * (narrow ? 1 : 0.42) / (fc * 0.61), tall)) + 'px';
        scr.classList.toggle('narrow', narrow);
      };
      new ResizeObserver(fit).observe(scr);

      // nome: parado de frente um tempo, depois dá uma volta completa
      const HOLD = 3200, SPIN = 1600;
      let last = -1, t0 = performance.now();
      name.textContent = spinFrame(0);
      if (!reduceMotion()) (function loop(now) {
        if (!alive()) return;
        const t = (now - t0) % (HOLD + SPIN);
        if (t > HOLD && now - last > 40) {
          const k = (t - HOLD) / SPIN, e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
          name.textContent = spinFrame(e * Math.PI * 2); last = now;
        } else if (t <= HOLD && last !== 0) { name.textContent = spinFrame(0); last = 0; }
        requestAnimationFrame(loop);
      })(t0);

      // retrato: decodifica e de vez em quando dá um "glitch" numa linha
      // a foto aparece só em volta do mouse (no toque, por um instante onde tocou)
      const fbox = $('.w-facebox', body);
      const spot = e => { const r = fbox.getBoundingClientRect(); fbox.style.setProperty('--mx', e.clientX - r.left + 'px'); fbox.style.setProperty('--my', e.clientY - r.top + 'px'); };
      fbox.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') spot(e); });
      fbox.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse') return;
        spot(e); fbox.classList.add('touch'); clearTimeout(fbox._t); fbox._t = setTimeout(() => fbox.classList.remove('touch'), 1600);
      });
      asciiPortrait(FACE_COLS()).then(async art => {
        if (!alive()) return;
        face.textContent = art; fit();
        await decode(face, art, 1400);
        const lines = art.split('\n');
        (function glitch() {
          if (!alive() || reduceMotion()) return;
          const i = Math.random() * lines.length | 0, shift = (Math.random() * 6 | 0) - 3;
          const g = lines.slice(); g[i] = (shift > 0 ? ' '.repeat(shift) + g[i] : g[i].slice(-shift)).replace(/[^ ]/g, c => Math.random() < .3 ? NOISE[Math.random() * NOISE.length | 0] : c);
          face.textContent = g.join('\n');
          setTimeout(() => { if (alive()) face.textContent = art; setTimeout(glitch, 900 + Math.random() * 2500); }, 110);
        })();
      });

      // textos: decodificam em sequência; depois o cargo fica trocando
      const [p1, p2] = $$('.w-p', body), help = $('.w-help', body), role = $('.w-role span', body);
      (async () => {
        await decode(role, 'Diretor de Arte', 600);
        await decode(p1, 'Bem-vindo(a) ao Portfólio Online de Victor Nascimento Barbosa, Diretor de Arte e Designer Gráfico em Salvador, BA.', 900);
        await decode(p2, 'Mais de 5 anos em identidade visual, social media e campanhas para agências, prefeituras e marcas. Em 2026: 286 peças em 4 meses para gestão pública, sites otimizados e um jogo 3D em produção. Aberto a vagas e freelas — híbrido ou remoto.', 900);
        await decode(help, `${touch ? 'Toque nos ícones pra abrir.' : 'Clique nos ícones pra abrir e arraste as janelas pela barra de título.'} O menu Iniciar fica no canto de baixo.`, 700);
        const ROLES = ['Diretor de Arte', 'Designer Gráfico', 'Social Media', 'Branding & Identidade Visual', 'Design com IA', 'Sites & Campanhas Digitais'];
        for (let k = 1; alive() && !reduceMotion(); k++) {
          await new Promise(r => setTimeout(r, 2200));
          if (alive()) await decode(role, ROLES[k % ROLES.length], 500);
        }
      })();
    }
  });
}

/* ================= MASCOTE: Pastinha =================
   Assistente ilustrado em vetor (SVG liso, com gradiente e brilho). As poses trocam braços, olhos, boca e pernas.
   Pisca, olha pros lados, fala num balão e de vez em quando arremessa "cards" no desktop.
   Card fica solto na tela; ao clicar ele se encaixa e vira uma janela normal. */

const BUDDY_SVG = `<svg class="pastinha" viewBox="0 0 120 124" aria-hidden="true">
  <defs>
    <linearGradient id="pbBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9dc78"/><stop offset="1" stop-color="#d9a73c"/></linearGradient>
    <linearGradient id="pbFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c4"/><stop offset=".55" stop-color="#ffe07a"/><stop offset="1" stop-color="#eab846"/></linearGradient>
    <linearGradient id="pbPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3ea"/></linearGradient>
    <radialGradient id="pbEye" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#f4f2ee"/><stop offset="1" stop-color="#d6d2ca"/></radialGradient>
    <radialGradient id="pbShade" cx=".25" cy=".15" r="1.05"><stop offset=".45" stop-color="#7a4a00" stop-opacity="0"/><stop offset="1" stop-color="#7a4a00" stop-opacity=".45"/></radialGradient>
    <linearGradient id="pbGloss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff6c0" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="pbShoe" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a5c"/><stop offset="1" stop-color="#b52a1c"/></radialGradient>
    <radialGradient id="pbGlove" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd3da"/></radialGradient>
  </defs>
  <ellipse class="pb-shadow" cx="60" cy="118" rx="30" ry="4.5" fill="#000" opacity=".22"/>
  <g class="pb-legs" stroke="#3b2a12" stroke-width="3.6" stroke-linecap="round" fill="none"><path class="pb-legL"/><path class="pb-legR"/></g>
  <ellipse class="pb-shoeL" rx="8" ry="4.6" fill="url(#pbShoe)" stroke="#3b2a12" stroke-width="2"/>
  <ellipse class="pb-shoeR" rx="8" ry="4.6" fill="url(#pbShoe)" stroke="#3b2a12" stroke-width="2"/>
  <path d="M17 34q0-6 6-6h19q4 0 6.5 3.6l3 4.4h44q6 0 6 6v50H17z" fill="url(#pbBack)" stroke="#5c3d0e" stroke-width="2.6" stroke-linejoin="round"/>
  <g transform="rotate(-5 60 30)">
    <rect x="33" y="12" width="52" height="36" rx="2.5" fill="url(#pbPaper)" stroke="#7d8391" stroke-width="2"/>
    <path d="M40 21h32M40 27h38M40 33h26" stroke="#aab1bf" stroke-width="2.2" stroke-linecap="round"/>
  </g>
  <path d="M13 50q0-6 6-6h82q6 0 5.6 6l-3.2 40q-.5 7-7 7H23q-6.5 0-7-7z" fill="url(#pbFront)" stroke="#5c3d0e" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M13 50q0-6 6-6h82q6 0 5.6 6l-3.2 40q-.5 7-7 7H23q-6.5 0-7-7z" fill="url(#pbShade)"/>
  <path d="M22 53q34-9 76-3" stroke="url(#pbGloss)" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M20 48.5h80" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
  <path d="M18.5 54l2.4 32" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
  <ellipse cx="34" cy="78" rx="6.5" ry="4" fill="#ff8fa3" opacity=".55"/>
  <ellipse cx="86" cy="78" rx="6.5" ry="4" fill="#ff8fa3" opacity=".55"/>
  <g class="pb-eyes">
    <ellipse class="pb-eye" cx="47" cy="64" rx="9.5" ry="11.5" fill="url(#pbEye)" stroke="#2b1d0a" stroke-width="2.2"/>
    <ellipse class="pb-eye" cx="73" cy="64" rx="9.5" ry="11.5" fill="url(#pbEye)" stroke="#2b1d0a" stroke-width="2.2"/>
    <g class="pb-pupils"><circle cx="48" cy="66" r="4.8" fill="#1d1838"/><circle cx="74" cy="66" r="4.8" fill="#1d1838"/>
      <circle cx="49.8" cy="64" r="2.2" fill="#fff"/><circle cx="75.8" cy="64" r="2.2" fill="#fff"/></g>
  </g>
  <g class="pb-lids" stroke="#2b1d0a" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M38 65q9 6 18 0"/><path d="M64 65q9 6 18 0"/></g>
  <g class="pb-brows" stroke="#5c3d0e" stroke-width="2.8" stroke-linecap="round" fill="none"><path d="M39 49q8-4 15 0"/><path d="M66 49q7-4 15 0"/></g>
  <path class="pb-mouth" stroke="#2b1d0a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <g stroke="#3b2a12" stroke-width="3.6" stroke-linecap="round" fill="none"><path class="pb-armL"/><path class="pb-armR"/></g>
  <circle class="pb-handL" r="5.6" fill="url(#pbGlove)" stroke="#3b2a12" stroke-width="2"/>
  <circle class="pb-handR" r="5.6" fill="url(#pbGlove)" stroke="#3b2a12" stroke-width="2"/>
</svg>`;

// braços: [caminho, mão x, mão y]
const ARM = {
  L: { down: ['M15 68Q5 76 7 88', 7, 90], hip: ['M15 68Q3 74 11 83', 11, 84], up: ['M15 66Q4 52 8 36', 8, 33], up2: ['M15 66Q1 56 3 40', 3, 37] },
  R: { down: ['M105 68Q115 76 113 88', 113, 90], wave1: ['M105 66Q118 58 115 41', 115, 38], wave2: ['M105 66Q121 52 108 37', 108, 35],
    throw: ['M105 64Q120 52 111 32', 111, 30], up: ['M105 66Q116 52 112 36', 112, 33], up2: ['M105 66Q119 56 117 40', 117, 37] }
};
const LEGS = { stand: ['M47 97L45 111', 'M73 97L75 111', 42, 113, 78, 113, 0], dangle: ['M47 97Q41 105 37 108', 'M73 97Q79 105 83 108', 35, 109, 85, 109, 18] };
const MOUTH = {
  smile: ['M51 82Q60 89 69 82', 'none'],
  talk: ['M50 80Q60 95 70 80Q60 84 50 80z', '#7a1f2a'],
  o: ['M60 78.5a4.5 5.5 0 1 0 .01 0z', '#7a1f2a']
};
const POSES = {
  idle: {}, blink: { eyes: 'closed' }, talk: { mouth: 'talk' },
  lookL: { look: -3 }, lookR: { look: 3 },
  wave1: { r: 'wave1', mouth: 'talk' }, wave2: { r: 'wave2' },
  throw: { l: 'hip', r: 'throw', mouth: 'o', eyes: 'wide' },
  dangle: { l: 'up2', r: 'up2', mouth: 'o', eyes: 'wide', legs: 'dangle' },
  jump: { l: 'up', r: 'up', mouth: 'talk', eyes: 'wide', legs: 'dangle' }
};
function pose(svg, name) {
  const p = { l: 'down', r: 'down', eyes: 'open', look: 0, mouth: 'smile', legs: 'stand', ...POSES[name] };
  const q = s => svg.querySelector(s);
  for (const side of ['L', 'R']) {
    const [d, hx, hy] = ARM[side][side === 'L' ? p.l : p.r];
    q('.pb-arm' + side).setAttribute('d', d);
    q('.pb-hand' + side).setAttribute('cx', hx); q('.pb-hand' + side).setAttribute('cy', hy);
  }
  const [lg, rg, lx, ly, rx, ry, rot] = LEGS[p.legs];
  q('.pb-legL').setAttribute('d', lg); q('.pb-legR').setAttribute('d', rg);
  q('.pb-shoeL').setAttribute('transform', `translate(${lx} ${ly}) rotate(${rot})`);
  q('.pb-shoeR').setAttribute('transform', `translate(${rx} ${ry}) rotate(${-rot})`);
  q('.pb-shadow').setAttribute('opacity', p.legs === 'dangle' ? '.1' : '.22');
  q('.pb-eyes').style.display = p.eyes === 'closed' ? 'none' : '';
  q('.pb-lids').style.display = p.eyes === 'closed' ? '' : 'none';
  svg.querySelectorAll('.pb-eye').forEach(e => e.setAttribute('ry', p.eyes === 'wide' ? 13 : 11.5));
  q('.pb-pupils').setAttribute('transform', `translate(${p.look} ${p.eyes === 'wide' ? -1 : 0})`);
  q('.pb-brows').setAttribute('transform', `translate(0 ${p.eyes === 'wide' ? -4 : 0})`);
  const [md, mf] = MOUTH[p.mouth];
  q('.pb-mouth').setAttribute('d', md); q('.pb-mouth').setAttribute('fill', mf);
}
const buddyArt = name => { const s = el(BUDDY_SVG); pose(s, name); return s; };

// cada pose vira uma imagem de 40px: vetor reduzido, borda dura e pontilhado ordenado (paleta "web-safe" de 216 cores),
// mostrada ampliada 3x sem suavizar, no jeito dos ícones renderizados dos anos 90
const BUDDY_IMG = {};
async function rasterBuddy(name) {
  const s = buddyArt(name);
  s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); s.setAttribute('width', 120); s.setAttribute('height', 124);
  s.querySelector('.pb-shadow').remove();
  BUDDY_IMG[name] = await ditherRaster(new XMLSerializer().serializeToString(s), 40, 42, 28);
}
await Promise.all(Object.keys(POSES).map(rasterBuddy));
console.assert(Object.keys(POSES).every(k => { try { pose(el(BUDDY_SVG), k); return true; } catch (e) { return false; } }), 'poses do mascote');

const pick = a => a[Math.random() * a.length | 0];
const BUDDY_TIPS = [
  'Um clique numa pasta abre os projetos.',
  'No "Sobre mim" dá pra rabiscar por cima com lápis, pincel e spray.',
  'Arrasta as janelas pela barra roxa. Pelo cantinho de baixo dá pra mudar o tamanho.',
  'Botão direito no desktop abre um menu escondido.',
  'Clica no relógio pra ver o calendário.',
  'O Victor tá aberto a vagas e freelas, híbrido ou remoto. Fica a dica!',
  'Quer o currículo do Victor? Tem um PDF ali no desktop.',
  'Passa o mouse no fundo da tela. Tem uma montanhazinha lá.'
];
const TOSS_LINES = ['Olha isso aqui!', 'Pega!', 'Lá vai!', 'Esse aqui é bom demais.', 'Ó, chegou coisa nova!'];

function openTip(text) {
  openWin('dica-' + Date.now(), {
    title: 'Dica do Pastinha', icon: 'folder', w: 380, h: 200, dialog: true,
    build(body, w) {
      body.innerHTML = `<div class="tipwin"><div class="well"><img class="tip-buddy" src="${BUDDY_IMG.wave2}" alt=""><p>${esc(text)}</p></div>
        <div class="actions"><button type="button" class="btn" data-x>OK</button></div></div>`;
      $('[data-x]', body).addEventListener('click', () => closeWin(w));
    }
  });
}

// cada tipo de card: título, ícone, conteúdo e o que abre ao encaixar
const CARD_KINDS = [
  () => {
    const p = pick(PROJECTS);
    return { title: p.name, icon: pIcon(p), line: pick(['Olha esse projeto!', 'Esse aqui ficou massa.', ...TOSS_LINES]),
      html: `<img class="c-thumb" src="assets/projetos/${p.dir}/t/01.webp" alt=""><b>${esc(p.name)}</b><small>${esc(p.tag)} · ${p.n} peças</small>`,
      open: () => openProject(p) };
  },
  () => {
    const p = pick(PROJECTS);
    return { title: p.name, icon: pIcon(p), line: pick(TOSS_LINES),
      html: `<img class="c-thumb" src="assets/projetos/${p.dir}/t/${pad(1 + (Math.random() * p.n | 0))}.webp" alt=""><b>${esc(p.name)}</b><small>Clica pra abrir a pasta</small>`,
      open: () => openProject(p) };
  },
  () => {
    const t = pick(BUDDY_TIPS);
    return { title: 'Dica do Pastinha', icon: 'image', line: 'Toma uma dica!', html: `<p>${esc(t)}</p>`, open: () => openTip(t) };
  },
  () => ({ title: 'Contato', icon: 'mail', line: 'Curtiu? Chama o Victor!',
    html: '<p><b>Bora trabalhar junto?</b></p><p>O Victor tá aberto a vagas e freelas, híbrido ou remoto.</p><small>Clica pra ver os contatos</small>',
    open: () => openApp('contato') }),
  () => ({ title: 'Currículo.pdf', icon: 'cv', line: 'Leva o currículo dele!',
    html: '<p><b>Currículo em PDF</b></p><p>Experiência, projetos e contato em 2 páginas.</p><small>Clica pra abrir</small>', open: openCurriculo }),
  () => ({ title: 'Sobre mim', icon: 'paint', line: 'Quer conhecer o Victor?',
    html: '<p><b>Quem é o Victor?</b></p><p>Diretor de Arte, Salvador, BA. Tem foto e rabisco no Paint.</p>', open: () => openApp('sobre') }),
  ...(playlistId() ? [() => ({ title: 'Rádio do Victor', icon: 'music', line: 'Bota um som aí!',
    html: '<p><b>Rádio do Victor</b></p><p>Uma playlist pra ouvir enquanto navega.</p><small>Clica pra abrir o player</small>', open: openRadio })] : []),
  () => {
    const ls = [...LOGOS].sort(() => Math.random() - .5).slice(0, 3);
    return { title: 'Marcas Atendidas', icon: 'folderLogo', line: 'Olha quem já trabalhou com ele!',
      html: `<div class="c-logos">${ls.map(([n, f]) => `<img src="assets/logos/${f}.webp" alt="${esc(n)}">`).join('')}</div><small>+${LOGOS.length - 3} marcas</small>`,
      open: () => openLogos() };
  }
];

const buddy = (() => {
  const root = el(`<div id="buddy" hidden>
    <div class="bubble" role="status" aria-live="polite" hidden><p></p><div class="b-acts"></div></div>
    <button type="button" class="b-body" aria-label="Pastinha, o assistente. Clique pra conversar"><img alt="" draggable="false"></button>
  </div>`);
  desk.append(root);
  const img = $('img', root), bubble = $('.bubble', root), txt = $('p', bubble), acts = $('.b-acts', bubble), body = $('.b-body', root);
  const btn = el(`<button id="buddy-btn" type="button" title="Chamar o Pastinha" aria-label="Chamar o Pastinha" hidden>${ico('folder')}</button>`);
  $('#tray').before(btn);
  const MAX_CARDS = () => isMobile() ? 2 : 3;
  let on = false, busy = 0, sayId = 0, hideT = 0, tickT = 0;
  const set = f => { img.src = BUDDY_IMG[f]; };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  set('idle');

  // vida: pisca e olha pros lados quando não tá fazendo nada
  (function life() {
    setTimeout(async () => {
      if (on && !busy) {
        const f = pick(['blink', 'blink', 'lookL', 'lookR']);
        set(f); await sleep(f === 'blink' ? 140 : 800); if (!busy) set('idle');
      }
      life();
    }, 1500 + Math.random() * 2500);
  })();

  // balão: texto "digitado" com a boca mexendo; actions = [[rótulo, fn], ...]
  async function say(text, actions = [], ms = 5200) {
    const id = ++sayId;
    clearTimeout(hideT);
    bubble.hidden = false; acts.innerHTML = ''; txt.textContent = '';
    root.classList.toggle('below', root.offsetTop < 170);
    busy++;
    for (let i = 1; i <= text.length && id === sayId; i++) {
      txt.textContent = text.slice(0, i);
      if (i % 4 === 0) set(i % 8 ? 'talk' : 'idle');
      if (!reduceMotion()) await sleep(22);
    }
    busy--;
    if (id !== sayId) return;
    txt.textContent = text; set('idle');
    actions.forEach(([label, fn]) => {
      const b = el(`<button type="button" class="btn">${esc(label)}</button>`);
      b.addEventListener('click', e => { e.stopPropagation(); bubble.hidden = true; fn(); });
      acts.append(b);
    });
    if (!actions.length) hideT = setTimeout(() => { if (id === sayId) bubble.hidden = true; }, ms);
  }

  // card: nasce no mascote e voa em arco até um lugar livre do desktop
  async function toss() {
    if (!on) return;
    if ($$('.card95').length >= MAX_CARDS()) return say(pick(BUDDY_TIPS));
    const k = pick(CARD_KINDS)();
    busy++;
    set('throw'); say(k.line);
    await sleep(380);
    const card = el(`<div class="card95" role="button" tabindex="0" aria-label="${esc(k.title)} — abrir">
      <div class="c-bar">${ico(k.icon)}<span>${esc(k.title)}</span><button type="button" class="c-x" aria-label="Descartar">${GLYPH.close}</button></div>
      <div class="c-body">${k.html}</div></div>`);
    desk.append(card);
    const DW = desk.clientWidth, DH = desk.clientHeight, cw = card.offsetWidth, ch = card.offsetHeight;
    const br = { x: root.offsetLeft, y: root.offsetTop, w: root.offsetWidth, h: root.offsetHeight };
    let x = 0, y = 0, free = false;
    const box = n => ({ x: n.offsetLeft, y: n.offsetTop, w: n.offsetWidth, h: n.offsetHeight });
    const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    const taken = [br, ...$$('.card95').filter(c => c !== card).map(box), ...$$('.dicon').map(n => { const r = n.getBoundingClientRect(), d = desk.getBoundingClientRect(); return { x: r.left - d.left, y: r.top - d.top, w: r.width, h: r.height }; })];
    for (let t = 0; t < 30 && !free; t++) { // evita ícones, o mascote e os outros cards
      x = clamp(Math.round(8 + Math.random() * (DW - cw - 16)), 8, DW - cw - 8);
      y = clamp(Math.round(16 + Math.random() * (DH - ch - 40)), 8, DH - ch - 8);
      free = !taken.some(o => hit({ x, y, w: cw, h: ch }, o));
    }
    if (!free) { card.remove(); busy--; set('idle'); return say(pick(BUDDY_TIPS)); } // sem lugar livre: só dá uma dica
    const r = Math.round(Math.random() * 14 - 7);
    card.style.cssText = `left:${x}px;top:${y}px;--r:${r}deg`; card.dataset.r = r;
    if (!reduceMotion()) {
      const dx = br.x + br.w / 2 - (x + cw / 2), dy = br.y + 30 - (y + ch / 2);
      card.animate([
        { transform: `translate(${dx}px,${dy}px) scale(.15) rotate(-80deg)` },
        { transform: `translate(${dx * .45}px,${dy * .45 - 140}px) scale(.75) rotate(200deg)`, offset: .55 },
        { transform: `translate(0,0) scale(1.06) rotate(${r + 360}deg)`, offset: .9 },
        { transform: `translate(0,0) scale(1) rotate(${r + 360}deg)` }
      ], { duration: 820, easing: 'cubic-bezier(.3,.6,.4,1)' });
    }
    wireCard(card, k);
    await sleep(500);
    busy--; set('idle');
  }

  // clique no card: ele se encaixa na posição da janela e vira janela de verdade
  function wireCard(card, k) {
    $('.c-x', card).addEventListener('click', e => {
      e.stopPropagation();
      card.animate([{ opacity: 1 }, { opacity: 0, transform: `rotate(${card.dataset.r}deg) scale(.6)` }], { duration: 180 }).onfinish = () => card.remove();
    });
    const go = () => {
      if (card.classList.contains('snap')) return;
      card.classList.add('snap');
      const from = { left: card.offsetLeft, top: card.offsetTop, width: card.offsetWidth, height: card.offsetHeight };
      k.open();
      const w = active;
      if (!w || reduceMotion()) return card.remove();
      const to = { left: w.node.offsetLeft, top: w.node.offsetTop, width: w.node.offsetWidth, height: w.node.offsetHeight };
      w.node.style.visibility = 'hidden';
      const px = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [a, b + 'px']));
      card.animate([{ ...px(from), transform: `rotate(${card.dataset.r}deg)` }, { ...px(to), transform: 'rotate(0deg)' }],
        { duration: 300, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' })
        .onfinish = () => { card.remove(); w.node.style.visibility = ''; };
    };
    card.addEventListener('click', go);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  }

  // arrastar o mascote: se debate com os bracinhos pra cima e balança; solto, sai voando com a velocidade do arremesso,
  // cai com gravidade, quica nas bordas e no chão e escorrega até parar. Clique sem arrastar abre o menuzinho dele
  const floorY = () => desk.clientHeight - root.offsetHeight - 12;
  let flail = 0, falling = 0, airborne = false;
  body.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const wasAir = airborne;
    if (airborne) { cancelAnimationFrame(falling); airborne = false; busy--; } // pegou no ar
    const ox = root.offsetLeft, oy = root.offsetTop;
    let moved = false, lastX = e.clientX, tilt = 0;
    const trail = [{ x: e.clientX, y: e.clientY, t: e.timeStamp }]; // últimas posições, pra medir a velocidade da soltura
    drag(body, e, (dx, dy, ev) => {
      trail.push({ x: ev.clientX, y: ev.clientY, t: ev.timeStamp });
      while (trail.length > 2 && ev.timeStamp - trail[0].t > 100) trail.shift();
      if (!moved && Math.hypot(dx, dy) < 5) return;
      if (!moved) {
        moved = true; busy++; sayId++; bubble.hidden = true; root.classList.add('held');
        let f = 0; set('dangle'); flail = setInterval(() => set(++f % 2 ? 'jump' : 'dangle'), 130);
      }
      // balança feito pêndulo, pendurado pela folha
      tilt = clamp(tilt * .7 + (lastX - ev.clientX) * .9, -28, 28); lastX = ev.clientX;
      img.style.transform = `rotate(${tilt}deg)`;
      root.style.right = root.style.bottom = 'auto';
      root.style.left = clamp(ox + dx, 0, desk.clientWidth - root.offsetWidth) + 'px';
      root.style.top = clamp(oy + dy, 0, floorY()) + 'px';
    }, ev => {
      if (!moved) { if (wasAir) { busy++; fall(); } else menu(); return; }
      clearInterval(flail); root.classList.remove('held');
      img.style.transform = '';
      // velocidade = deslocamento nos últimos ~100 ms; parou antes de soltar = cai reto
      const p0 = trail[0], dt = (ev.timeStamp - p0.t) / 1000;
      const still = ev.timeStamp - trail[trail.length - 1].t > 80 || dt < .012;
      const V = 3200;
      fall(still ? 0 : clamp((ev.clientX - p0.x) / dt, -V, V), still ? 0 : clamp((ev.clientY - p0.y) / dt, -V, V));
    });
  });
  // voo: gravidade + resistência do ar, quica nas paredes, no teto e no chão (em cima da barra de tarefas),
  // amassa a cada impacto e escorrega no chão com atrito até parar
  const squash = k => reduceMotion() || img.animate([
    { transform: `scale(${1 + .25 * k}, ${1 - .3 * k})` },
    { transform: `translateY(${-30 * k}px) scale(.94, 1.08)`, offset: .45 },
    { transform: 'scale(1.06, .94)', offset: .8 },
    { transform: 'none' }
  ], { duration: 420, easing: 'ease-out' });
  function fall(vx = 0, vy = 0) {
    const G = 2800, maxX = () => desk.clientWidth - root.offsetWidth;
    let x = root.offsetLeft, y = root.offsetTop, rot = 0, last = performance.now(), bounces = 0;
    const put = () => { root.style.left = x + 'px'; root.style.top = y + 'px'; };
    const land = impact => {
      airborne = false; y = floorY(); put();
      img.style.transform = ''; set('idle'); busy--;
      root.classList.toggle('below', y < 170);
      if (impact > 250) squash(Math.min(1, impact / 1800));
    };
    airborne = true;
    if (reduceMotion()) return land(0);
    set('jump');
    (function step(now) {
      const dt = clamp((now - last) / 1000, 0, .033); last = now;
      const floor = floorY(), mx = maxX();
      vy += G * dt;
      vx *= 1 - .35 * dt; // ar
      x += vx * dt; y += vy * dt;
      if (x < 0) { x = 0; vx = -vx * .6; } else if (x > mx) { x = mx; vx = -vx * .6; }
      if (y < 0) { y = 0; vy = -vy * .5; }
      let onFloor = false;
      if (y >= floor) {
        y = floor;
        if (vy > 450 && bounces < 5) { // quica
          squash(Math.min(1, vy / 1800) * .7);
          vy = -vy * .42; vx *= .8; bounces++;
        } else { // escorrega
          const hit = vy;
          onFloor = true; vy = 0;
          vx *= Math.max(0, 1 - 7 * dt);
          if (Math.abs(vx) < 25) return land(hit);
        }
      }
      // gira no ar conforme a velocidade de lado; no chão endireita
      rot = onFloor ? (((rot + 180) % 360 + 360) % 360 - 180) * .8 : rot + vx * dt * .25; // no chão, desvira pelo lado mais curto
      img.style.transform = Math.abs(rot) > .5 ? `rotate(${rot}deg)` : '';
      set(onFloor ? 'idle' : vy < 0 ? 'jump' : 'dangle');
      put();
      falling = requestAnimationFrame(step);
    })(last);
  }
  body.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); menu(); } });
  const menu = () => say('E aí, o que você quer?', [
    ['Joga um card', toss], ['Me dá uma dica', () => say(pick(BUDDY_TIPS))], ['Some daqui', hide]
  ]);

  function schedule() {
    clearTimeout(tickT);
    if (on && !quiet) tickT = setTimeout(() => {
      const free = !document.hidden && $('#shutdown').hidden && $('#boot').hidden && bubble.hidden;
      if (free) Math.random() < .7 ? toss() : say(pick(BUDDY_TIPS));
      schedule();
    }, 28000 + Math.random() * 22000);
  }

  // "Some daqui": some e volta sozinho em 30 s pro canto, quieto (só fala ou joga card se pedirem no menu dele).
  // Chamado pelo botão da barra de tarefas, volta ao normal
  let quiet = false, backT = 0;
  async function show(greet, calm = false) {
    if (on) return;
    clearTimeout(backT); quiet = calm;
    on = true; root.hidden = false; btn.hidden = true;
    root.style.cssText = '';
    if (!reduceMotion()) root.animate([{ transform: 'translateY(160px)' }, { transform: 'translateY(-14px)', offset: .7 }, { transform: 'none' }], { duration: 600, easing: 'ease-out' });
    busy++; set('jump'); await sleep(450);
    for (let i = 0; i < 4; i++) { set(i % 2 ? 'wave2' : 'wave1'); await sleep(200); }
    busy--; set('idle');
    if (quiet) return;
    say(greet || 'Voltei! Pode contar comigo.');
    setTimeout(() => { if (!quiet) toss(); }, 9000);
    schedule();
  }
  async function hide() {
    on = false; clearTimeout(tickT); clearTimeout(hideT); sayId++;
    bubble.hidden = true;
    set('wave1');
    if (!reduceMotion()) await root.animate([{ transform: 'none' }, { transform: 'translateY(-20px)', offset: .3 }, { transform: 'translateY(200px)' }], { duration: 500, easing: 'ease-in' }).finished;
    root.hidden = true; btn.hidden = false;
    backT = setTimeout(() => show(null, true), 30000);
  }
  btn.addEventListener('click', () => show());
  return { show, hide, say, toss };
})();
console.assert(CARD_KINDS.every(f => f().open), 'mascote');

// checagem rápida: todo app e todo ícone referenciado existe
Object.values(APPS).forEach(a => console.assert(ICON_IMG[a.icon + '@24'] && typeof a.open === 'function', 'app inválido', a));

await runBoot();
openWelcome();
setTimeout(() => buddy.show('Oi! Eu sou o Pastinha, o assistente do Portfólio Online. De vez em quando eu jogo umas coisas na tela, é só clicar nelas!'), 2500);
})();
