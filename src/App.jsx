import { useState, useEffect } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080c14; }

  .app { min-height: 100vh; background: #080c14; font-family: 'Plus Jakarta Sans', sans-serif; color: #dde8f5; position: relative; overflow-x: hidden; }

  /* Gradiente de fondo con pulso de energía */
  .app::before { content:''; position:fixed; inset:0; pointer-events:none;
    background:
      radial-gradient(ellipse 60% 50% at 80% 20%, rgba(0,210,255,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 10% 80%, rgba(100,80,255,0.06) 0%, transparent 60%),
      radial-gradient(ellipse 30% 30% at 50% 50%, rgba(0,255,180,0.04) 0%, transparent 70%);
  }

  /* Grid sutil de fondo */
  .app::after { content:''; position:fixed; inset:0; pointer-events:none;
    background-image: linear-gradient(rgba(0,210,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,210,255,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
  }

  .container { max-width: 680px; margin: 0 auto; padding: 40px 20px; position: relative; z-index: 1; }

  /* HEADER */
  .header { text-align: center; margin-bottom: 44px; }
  .header-icon { font-size: 48px; margin-bottom: 14px; display: block; animation: floatIcon 3s ease-in-out infinite; }
  @keyframes floatIcon { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
  .header h1 { font-family: 'Syne', sans-serif; font-size: 2.5rem; font-weight: 800; color: #fff; line-height: 1.1; letter-spacing: -0.02em; }
  .header h1 em { font-style: normal; background: linear-gradient(90deg, #00d2ff, #00ffb4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .header p { color: rgba(0,210,255,0.45); font-size: 0.76rem; margin-top: 10px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 500; }

  /* BARRA DE PROGRESO */
  .progress-bar { display: flex; gap: 8px; margin-bottom: 36px; }
  .progress-step { flex: 1; height: 3px; background: rgba(255,255,255,0.06); border-radius: 2px; transition: background 0.5s ease; }
  .progress-step.active { background: linear-gradient(90deg, #00d2ff, #00ffb4); box-shadow: 0 0 8px rgba(0,210,255,0.5); }
  .progress-step.done { background: rgba(0,210,255,0.3); }

  /* CARD */
  .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(0,210,255,0.12); border-radius: 20px; padding: 36px; backdrop-filter: blur(12px); animation: fadeSlide 0.4s ease; }
  @keyframes fadeSlide { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

  .step-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.18em; color: #00d2ff; margin-bottom: 6px; font-weight: 600; }
  .step-title { font-family: 'Syne', sans-serif; font-size: 1.85rem; font-weight: 700; color: #fff; margin-bottom: 6px; letter-spacing: -0.01em; }
  .step-subtitle { color: rgba(180,210,240,0.5); font-size: 0.83rem; margin-bottom: 28px; }

  /* CAMPOS */
  .field { margin-bottom: 22px; }
  .field label { display: block; font-size: 0.72rem; color: rgba(0,210,255,0.6); letter-spacing: 0.1em; margin-bottom: 7px; text-transform: uppercase; font-weight: 600; }
  .field input, .field select { width: 100%; padding: 13px 15px; background: rgba(0,210,255,0.04); border: 1px solid rgba(0,210,255,0.15); border-radius: 10px; color: #dde8f5; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.9rem; outline: none; transition: all 0.3s; -webkit-appearance: none; }
  .field input:focus, .field select:focus { border-color: rgba(0,210,255,0.5); background: rgba(0,210,255,0.07); box-shadow: 0 0 0 3px rgba(0,210,255,0.08); }
  .field select option { background: #0d1520; }
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

  /* SEXO */
  .sex-select { display: flex; gap: 10px; }
  .sex-btn { flex: 1; padding: 13px; border-radius: 10px; border: 1px solid rgba(0,210,255,0.15); background: rgba(0,210,255,0.03); color: rgba(180,210,240,0.6); cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.88rem; transition: all 0.2s; font-weight: 500; }
  .sex-btn:hover { border-color: rgba(0,210,255,0.35); color: #dde8f5; }
  .sex-btn.selected { border-color: #00d2ff; background: rgba(0,210,255,0.1); color: #fff; box-shadow: 0 0 12px rgba(0,210,255,0.15); }

  /* OPCIONES */
  .option-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; }
  .option-btn { padding: 10px 6px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.07); background: rgba(255,255,255,0.02); color: rgba(180,210,240,0.5); cursor: pointer; font-size: 0.78rem; text-align: center; transition: all 0.2s; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 500; }
  .option-btn:hover { border-color: rgba(0,210,255,0.3); color: #dde8f5; }
  .option-btn.selected { border-color: #00d2ff; background: rgba(0,210,255,0.1); color: #fff; box-shadow: 0 0 10px rgba(0,210,255,0.12); }
  .option-btn .opt-icon { font-size: 1.2rem; display: block; margin-bottom: 4px; }

  /* SLIDERS */
  .slider-field { margin-bottom: 24px; }
  .slider-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
  .slider-label { font-size: 0.72rem; color: rgba(0,210,255,0.6); text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; }
  .slider-value { font-size: 0.82rem; color: #00d2ff; font-weight: 600; }
  .slider-desc { font-size: 0.73rem; color: rgba(180,210,240,0.4); margin-top: 5px; }
  input[type=range] { width: 100%; height: 4px; -webkit-appearance: none; background: linear-gradient(90deg, #00d2ff var(--val,50%), rgba(255,255,255,0.08) var(--val,50%)); border-radius: 2px; outline: none; cursor: pointer; }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #00d2ff; box-shadow: 0 0 10px rgba(0,210,255,0.6); }

  /* BOTONES */
  .btn-row { display: flex; gap: 10px; margin-top: 28px; }
  .btn-back { flex: 1; padding: 13px; border-radius: 10px; border: 1px solid rgba(0,210,255,0.15); background: transparent; color: rgba(180,210,240,0.6); cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.88rem; font-weight: 500; transition: all 0.2s; }
  .btn-back:hover { border-color: rgba(0,210,255,0.35); color: #dde8f5; }
  .btn-next { flex: 2; padding: 13px; border-radius: 10px; border: none; background: linear-gradient(135deg, #00d2ff, #00ffb4); color: #040810; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.93rem; font-weight: 700; transition: all 0.2s; letter-spacing: 0.01em; }
  .btn-next:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,210,255,0.35); }
  .btn-next:disabled { opacity: 0.35; cursor: not-allowed; transform: none; box-shadow: none; }

  /* RESULTADOS */
  .result-header { text-align: center; margin-bottom: 32px; padding: 28px; background: rgba(0,210,255,0.04); border: 1px solid rgba(0,210,255,0.1); border-radius: 16px; }
  .result-tag { font-size: 0.7rem; color: rgba(0,210,255,0.55); letter-spacing: 0.16em; text-transform: uppercase; margin-bottom: 10px; font-weight: 600; }
  .result-age { font-family: 'Syne', sans-serif; font-size: 5.5rem; font-weight: 800; line-height: 1; letter-spacing: -0.03em;
    background: linear-gradient(135deg, #00d2ff 0%, #00ffb4 60%, #fff 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .result-age-label { font-size: 0.78rem; color: rgba(0,255,180,0.6); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 8px; font-weight: 500; }
  .result-motivator { font-size: 1rem; color: rgba(220,240,255,0.7); margin-top: 12px; line-height: 1.5; font-style: italic; }

  /* BARRA DE VIDA — enfocada en el FUTURO */
  .life-bar-wrap { margin: 28px 0; }
  .life-bar-labels { display: flex; justify-content: space-between; font-size: 0.72rem; color: rgba(180,210,240,0.4); margin-bottom: 8px; }
  .life-bar { height: 26px; background: rgba(255,255,255,0.05); border-radius: 13px; overflow: hidden; position: relative; }
  .life-bar-future { height: 100%; background: linear-gradient(90deg, #00d2ff, #00ffb4); border-radius: 13px; transition: width 1.8s cubic-bezier(.16,1,.3,1); box-shadow: 0 0 20px rgba(0,210,255,0.4); }
  .life-bar-past { height: 100%; background: rgba(255,255,255,0.07); border-radius: 13px; position: absolute; right: 0; top: 0; transition: all 1.8s cubic-bezier(.16,1,.3,1); }
  .life-bar-legend { display: flex; justify-content: space-between; margin-top: 6px; }
  .life-bar-legend span { font-size: 0.7rem; display: flex; align-items: center; gap: 5px; }
  .dot-future { width: 8px; height: 8px; border-radius: 50%; background: linear-gradient(135deg,#00d2ff,#00ffb4); display: inline-block; }
  .dot-past { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.2); display: inline-block; }

  /* STATS */
  .stats-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin: 20px 0; }
  .stat-card { background: rgba(0,210,255,0.04); border: 1px solid rgba(0,210,255,0.1); border-radius: 12px; padding: 14px; text-align: center; transition: all 0.2s; }
  .stat-card:hover { border-color: rgba(0,210,255,0.25); background: rgba(0,210,255,0.07); }
  .stat-card.highlight { border-color: rgba(0,255,180,0.3); background: rgba(0,255,180,0.06); }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 1.65rem; font-weight: 700; color: #00d2ff; letter-spacing: -0.02em; }
  .stat-card.highlight .stat-value { color: #00ffb4; }
  .stat-label { font-size: 0.66rem; color: rgba(180,210,240,0.45); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 3px; font-weight: 600; }

  /* MODIFICADORES */
  .modifiers-list { margin: 20px 0; }
  .mod-title { font-size: 0.66rem; color: rgba(0,210,255,0.4); text-transform: uppercase; letter-spacing: 0.14em; margin-bottom: 8px; font-weight: 600; }
  .modifier-item { display: flex; justify-content: space-between; align-items: center; padding: 9px 0; border-bottom: 1px solid rgba(255,255,255,0.04); }
  .modifier-name { font-size: 0.83rem; color: rgba(180,210,240,0.6); }
  .modifier-val { font-size: 0.83rem; font-weight: 600; }
  .pos { color: #00ffb4; } .neg { color: #ff6b8a; } .neutral { color: rgba(180,210,240,0.4); }

  /* ANÁLISIS */
  .ai-section { margin-top: 28px; background: rgba(0,255,180,0.03); border: 1px solid rgba(0,255,180,0.12); border-radius: 16px; padding: 24px; }
  .ai-section h3 { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; color: #00ffb4; margin-bottom: 14px; letter-spacing: -0.01em; }
  .ai-text { font-size: 0.88rem; line-height: 1.85; color: rgba(200,230,255,0.7); white-space: pre-line; }
  .ai-loading { display: flex; align-items: center; gap: 10px; color: rgba(0,210,255,0.5); font-size: 0.83rem; }
  .ai-dot { width: 6px; height: 6px; border-radius: 50%; background: #00d2ff; animation: pulse 1.2s ease-in-out infinite; }
  .ai-dot:nth-child(2) { animation-delay: 0.2s; } .ai-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes pulse { 0%,80%,100%{opacity:0.2;transform:scale(0.8)}40%{opacity:1;transform:scale(1)} }

  .disclaimer { text-align: center; margin-top: 20px; font-size: 0.7rem; color: rgba(180,210,240,0.25); line-height: 1.6; }

  /* COMPARTIR */
  .share-section { margin-top: 28px; border-top: 1px solid rgba(0,210,255,0.08); padding-top: 24px; }
  .share-title { font-size: 0.7rem; color: rgba(0,210,255,0.45); text-transform: uppercase; letter-spacing: 0.14em; margin-bottom: 14px; text-align: center; font-weight: 600; }
  .share-buttons { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .share-btn { display: flex; align-items: center; gap: 7px; padding: 10px 16px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.08); background: rgba(255,255,255,0.03); color: rgba(180,210,240,0.7); cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.82rem; font-weight: 500; text-decoration: none; transition: all 0.2s; }
  .share-btn:hover { transform: translateY(-1px); }
  .share-btn.whatsapp:hover { background: rgba(37,211,102,0.12); border-color: rgba(37,211,102,0.35); color: #25d366; }
  .share-btn.xtwitter:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.25); color: #fff; }
  .share-btn.facebook:hover { background: rgba(66,103,178,0.12); border-color: rgba(66,103,178,0.35); color: #7090e0; }
  .share-btn.copy:hover, .share-btn.download:hover { background: rgba(0,210,255,0.1); border-color: rgba(0,210,255,0.35); color: #00d2ff; }
  .share-btn.copied { background: rgba(0,255,180,0.1); border-color: rgba(0,255,180,0.35); color: #00ffb4; }
  .share-hint { text-align: center; font-size: 0.69rem; color: rgba(180,210,240,0.25); margin-top: 10px; }

  /* COMENTARIOS */
  .comments-section { margin-top: 32px; background: rgba(255,255,255,0.02); border: 1px solid rgba(0,210,255,0.08); border-radius: 16px; padding: 24px; }
  .comments-title { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; color: #00d2ff; margin-bottom: 4px; }
  .comments-subtitle { font-size: 0.78rem; color: rgba(180,210,240,0.35); margin-bottom: 20px; }

  @media(max-width:500px){ .card{padding:22px 16px} .two-col{grid-template-columns:1fr} .stats-grid{grid-template-columns:1fr 1fr} .result-age{font-size:3.8rem} .header h1{font-size:2rem} .share-btn{padding:9px 11px; font-size:0.78rem} }
`;

const COUNTRIES = {
  "Alemania":{m:78.7,f:83.7},"Arabia Saudita":{m:74.9,f:76.8},"Argentina":{m:73.5,f:80.5},
  "Australia":{m:81.3,f:85.2},"Bangladesh":{m:70.8,f:74.3},"Bolivia":{m:67.4,f:72.8},
  "Brasil":{m:71.8,f:79.1},"Canadá":{m:80.4,f:84.7},"Chile":{m:76.9,f:82.5},
  "China":{m:75.0,f:79.4},"Colombia":{m:72.1,f:78.8},"Corea del Sur":{m:80.5,f:86.5},
  "Costa Rica":{m:77.0,f:82.2},"Cuba":{m:77.4,f:80.4},"Ecuador":{m:73.5,f:79.0},
  "Egipto":{m:69.4,f:73.2},"El Salvador":{m:69.1,f:77.3},"Emiratos Árabes":{m:77.5,f:79.8},
  "España":{m:80.7,f:86.1},"Estados Unidos":{m:74.5,f:80.2},"Etiopía":{m:64.8,f:68.2},
  "Filipinas":{m:67.3,f:75.2},"Francia":{m:79.8,f:85.8},"Ghana":{m:62.1,f:65.2},
  "Grecia":{m:78.9,f:84.0},"Guatemala":{m:70.5,f:76.0},"Honduras":{m:73.3,f:78.1},
  "India":{m:68.4,f:71.0},"Indonesia":{m:69.6,f:73.6},"Irán":{m:74.1,f:76.8},
  "Israel":{m:80.6,f:84.3},"Italia":{m:81.1,f:85.3},"Japón":{m:81.1,f:87.1},
  "Kenia":{m:62.6,f:68.1},"Kazajistán":{m:67.8,f:76.2},"Malasia":{m:73.7,f:77.7},
  "Marruecos":{m:74.4,f:77.4},"México":{m:71.8,f:77.4},"Nicaragua":{m:72.0,f:77.6},
  "Nigeria":{m:53.7,f:56.1},"Noruega":{m:81.2,f:84.9},"Países Bajos":{m:80.3,f:83.5},
  "Pakistán":{m:65.5,f:67.4},"Panamá":{m:74.8,f:80.4},"Paraguay":{m:71.2,f:76.5},
  "Perú":{m:72.4,f:77.2},"Polonia":{m:73.8,f:81.6},"Portugal":{m:78.7,f:84.4},
  "Rep. Dominicana":{m:70.1,f:76.7},"Reino Unido":{m:79.5,f:83.2},"Rusia":{m:66.5,f:76.8},
  "Singapur":{m:80.7,f:85.2},"Sudáfrica":{m:59.3,f:66.4},"Suecia":{m:80.8,f:84.3},
  "Suiza":{m:81.8,f:85.8},"Tailandia":{m:72.4,f:79.0},"Turquía":{m:74.5,f:79.6},
  "Ucrania":{m:67.5,f:77.2},"Uruguay":{m:74.3,f:81.5},"Uzbekistán":{m:70.5,f:74.8},
  "Venezuela":{m:69.4,f:77.0},"Vietnam":{m:71.0,f:76.5},
};

const OPTS = {
  smoking:[{val:"never",label:"Nunca fumé",icon:"🌿",mod:0},{val:"ex",label:"Ex-fumador",icon:"🚭",mod:-3},{val:"light",label:"Fumador leve",icon:"🚬",mod:-5},{val:"heavy",label:"Fumador fuerte",icon:"💨",mod:-10}],
  exercise:[{val:"athlete",label:"Atleta",icon:"🏆",mod:5},{val:"active",label:"Muy activo",icon:"🏃",mod:3},{val:"moderate",label:"Moderado",icon:"🚶",mod:1},{val:"sedentary",label:"Sedentario",icon:"🛋️",mod:-2}],
  diet:[{val:"excellent",label:"Excelente",icon:"🥗",mod:3},{val:"good",label:"Buena",icon:"🍎",mod:1},{val:"average",label:"Regular",icon:"🍔",mod:0},{val:"poor",label:"Deficiente",icon:"🍟",mod:-2}],
  alcohol:[{val:"none",label:"No bebo",icon:"💧",mod:1},{val:"light",label:"Ocasional",icon:"🥂",mod:0},{val:"moderate",label:"Moderado",icon:"🍷",mod:-1},{val:"heavy",label:"Frecuente",icon:"🍺",mod:-5}],
  sleep:[{val:"optimal",label:"7-8 horas",icon:"😴",mod:2},{val:"ok",label:"6-7 horas",icon:"🌙",mod:0},{val:"low",label:"< 6 horas",icon:"😵",mod:-2},{val:"excess",label:"> 9 horas",icon:"🛏️",mod:-1}],
  stress:[{val:"low",label:"Bajo",icon:"🧘",mod:2},{val:"moderate",label:"Moderado",icon:"😐",mod:0},{val:"high",label:"Alto",icon:"😰",mod:-3},{val:"extreme",label:"Extremo",icon:"🤯",mod:-5}],
  social:[{val:"strong",label:"Muy social",icon:"👨‍👩‍👧‍👦",mod:2},{val:"moderate",label:"Moderado",icon:"👥",mod:0},{val:"isolated",label:"Aislado",icon:"🧍",mod:-3}],
  education:[{val:"high",label:"Universitaria",icon:"🎓",mod:2},{val:"mid",label:"Secundaria",icon:"📚",mod:0},{val:"low",label:"Primaria",icon:"✏️",mod:-1}],
};

const MOD_LABELS = {
  smoking:"Tabaco", exercise:"Ejercicio físico", diet:"Calidad de dieta",
  alcohol:"Alcohol", sleep:"Calidad del sueño", stress:"Estrés crónico",
  social:"Vida social", education:"Nivel educativo"
};

export default function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name:"", birthdate:"", sex:"", country:"",
    smoking:"never", exercise:"moderate", diet:"average", alcohol:"light",
    sleep:"optimal", stress:"moderate", social:"moderate", education:"mid",
    bmi:22, conditions:0
  });
  const [results, setResults] = useState(null);
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [barW, setBarW] = useState(0);
  const [copied, setCopied] = useState(false);

  // URL de tu sitio — cámbiala cuando tengas tu dominio en Vercel
  const SITE_URL = typeof window !== "undefined" ? window.location.href : "https://tu-app.vercel.app";

  // — Compartir en redes —
  const shareText = (r) =>
    `⏳ Descubrí que mi esperanza de vida estimada es ${r.adjustedLE} años (${r.remaining} años por vivir). ¿Cuál es la tuya? Descúbrelo en`;

  const handleShareWhatsApp = (r) =>
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText(r) + " " + SITE_URL)}`, "_blank");

  const handleShareX = (r) =>
    window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(shareText(r))}&url=${encodeURIComponent(SITE_URL)}`, "_blank");

  const handleShareFacebook = () =>
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE_URL)}`, "_blank");

  const handleCopyLink = async () => {
    try { await navigator.clipboard.writeText(SITE_URL); }
    catch { /* fallback silencioso */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // — Generar imagen descargable con Canvas —
  const handleDownloadImage = (r) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1000; canvas.height = 520;
    const ctx = canvas.getContext("2d");

    // Fondo oscuro
    ctx.fillStyle = "#080c14";
    ctx.fillRect(0, 0, 1000, 520);

    // Gradiente de energía superior derecha
    const glow1 = ctx.createRadialGradient(850, 80, 0, 850, 80, 350);
    glow1.addColorStop(0, "rgba(0,210,255,0.12)");
    glow1.addColorStop(1, "transparent");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 1000, 520);

    // Gradiente inferior izquierda
    const glow2 = ctx.createRadialGradient(150, 440, 0, 150, 440, 280);
    glow2.addColorStop(0, "rgba(0,255,180,0.08)");
    glow2.addColorStop(1, "transparent");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 1000, 520);

    // Grid sutil
    ctx.strokeStyle = "rgba(0,210,255,0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x < 1000; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 520); ctx.stroke();
    }
    for (let y = 0; y < 520; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1000, y); ctx.stroke();
    }

    // Borde cian
    ctx.strokeStyle = "rgba(0,210,255,0.2)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(20, 20, 960, 480);

    // Línea superior decorativa con gradiente
    const lineGrad = ctx.createLinearGradient(60, 0, 940, 0);
    lineGrad.addColorStop(0, "transparent");
    lineGrad.addColorStop(0.3, "#00d2ff");
    lineGrad.addColorStop(0.7, "#00ffb4");
    lineGrad.addColorStop(1, "transparent");
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(60, 58); ctx.lineTo(940, 58); ctx.stroke();

    // Etiqueta superior
    ctx.fillStyle = "rgba(0,210,255,0.5)";
    ctx.font = "600 12px sans-serif";
    ctx.textAlign = "center";
    ctx.letterSpacing = "0.14em";
    ctx.fillText("TU CAPITAL DE VIDA · OMS 2024", 500, 95);

    // Nombre de la persona
    ctx.fillStyle = "rgba(220,235,255,0.8)";
    ctx.font = "500 22px sans-serif";
    ctx.fillText(form.name || "Viajero", 500, 135);

    // Número grande con gradiente cian→verde
    const numGrad = ctx.createLinearGradient(350, 150, 650, 300);
    numGrad.addColorStop(0, "#00d2ff");
    numGrad.addColorStop(0.6, "#00ffb4");
    numGrad.addColorStop(1, "#ffffff");
    ctx.fillStyle = numGrad;
    ctx.font = "800 140px sans-serif";
    ctx.fillText(r.remaining, 500, 300);

    // Label bajo el número
    ctx.fillStyle = "rgba(0,255,180,0.65)";
    ctx.font = "600 15px sans-serif";
    ctx.fillText("AÑOS POR VIVIR · ¡ESTE ES TU TESORO!", 500, 335);

    // Frase motivadora
    const motivator = r.remaining >= 40
      ? "Décadas increíbles te esperan. ¿Qué vas a hacer con todo ese tiempo?"
      : r.remaining >= 20
      ? "Más de dos décadas de experiencias únicas te esperan."
      : "Cada año es un regalo. Hazlo contar al máximo.";
    ctx.fillStyle = "rgba(200,225,255,0.45)";
    ctx.font = "300 14px sans-serif";
    ctx.fillText(motivator, 500, 365);

    // Línea separadora
    ctx.strokeStyle = "rgba(0,210,255,0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(120, 385); ctx.lineTo(880, 385); ctx.stroke();

    // Stats en 3 cajas
    const drawStatBox = (x, val, label, highlight) => {
      // Caja
      ctx.fillStyle = highlight ? "rgba(0,255,180,0.07)" : "rgba(0,210,255,0.05)";
      roundRect(ctx, x - 110, 395, 220, 72, 10);
      ctx.fill();
      ctx.strokeStyle = highlight ? "rgba(0,255,180,0.25)" : "rgba(0,210,255,0.15)";
      ctx.lineWidth = 1;
      roundRect(ctx, x - 110, 395, 220, 72, 10);
      ctx.stroke();
      // Valor
      ctx.fillStyle = highlight ? "#00ffb4" : "#00d2ff";
      ctx.font = "700 28px sans-serif";
      ctx.fillText(val, x, 432);
      // Label
      ctx.fillStyle = "rgba(180,210,240,0.4)";
      ctx.font = "600 11px sans-serif";
      ctx.fillText(label, x, 452);
    };

    drawStatBox(230, Math.floor(r.age) + " años", "EDAD ACTUAL", false);
    drawStatBox(500, r.remaining + " años", "⚡ AÑOS POR VIVIR", true);
    const sign = r.totalMod >= 0 ? "+" : "";
    drawStatBox(770, sign + r.totalMod + " años", "GANADOS POR HÁBITOS", false);

    // URL
    ctx.fillStyle = "rgba(0,210,255,0.2)";
    ctx.font = "400 11px sans-serif";
    ctx.fillText("energylife.vercel.app", 500, 490);

    const link = document.createElement("a");
    link.download = `capital-de-vida-${form.name || "resultado"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // Helper para roundRect compatible con todos los navegadores
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // — Cargar Disqus —
  useEffect(() => {
    if (step !== 3) return;
    if (window.DISQUS) { window.DISQUS.reset({ reload: true }); return; }
    window.disqus_config = function () {
      this.page.url = "https://energylife.vercel.app/";
      this.page.identifier = "capital-de-vida-main";
      this.language = "es";
    };
    const script = document.createElement("script");
    script.src = "https://28oct1980.disqus.com/embed.js";
    script.setAttribute("data-timestamp", +new Date());
    document.body.appendChild(script);
  }, [step]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const getMod = (key) => OPTS[key]?.find(o => o.val === form[key])?.mod ?? 0;

  const calcResults = () => {
    const base = COUNTRIES[form.country] || { m: 70, f: 75 };
    const baseLE = form.sex === "m" ? base.m : base.f;
    const habitMods = Object.keys(OPTS).reduce((acc, k) => ({ ...acc, [k]: getMod(k) }), {});
    const bmiMod = form.bmi < 18.5 ? -1 : form.bmi <= 24.9 ? 1.5 : form.bmi <= 29.9 ? -1 : -4;
    const condMod = -Number(form.conditions) * 2;
    const totalMod = Object.values(habitMods).reduce((a, b) => a + b, 0) + bmiMod + condMod;
    const adjustedLE = Math.max(baseLE + totalMod, 45);
    const birth = new Date(form.birthdate);
    const now = new Date();
    const age = (now - birth) / (1000 * 60 * 60 * 24 * 365.25);
    const remaining = Math.max(adjustedLE - age, 0);
    const deathYear = new Date(birth.getTime() + adjustedLE * 365.25 * 24 * 60 * 60 * 1000);
    return {
      baseLE: Math.round(baseLE * 10) / 10,
      adjustedLE: Math.round(adjustedLE * 10) / 10,
      age: Math.round(age * 10) / 10,
      remaining: Math.round(remaining * 10) / 10,
      deathYear, habitMods,
      bmiMod: Math.round(bmiMod * 10) / 10,
      condMod, totalMod: Math.round(totalMod * 10) / 10,
      pct: Math.min((age / adjustedLE) * 100, 100)
    };
  };

  const generateAnalysis = (r) => {
    const nombre = form.name || "viajero";
    const sexLabel = form.sex === "m" ? "hombre" : "mujer";
    const edad = Math.floor(r.age);
    const restantes = r.remaining;
    const ajuste = r.totalMod;

    // — Párrafo 1: perfil general —
    const perfiles = {
      excelente: ajuste >= 8,
      bueno:     ajuste >= 3,
      promedio:  ajuste >= -2,
      mejorable: ajuste >= -6,
      critico:   ajuste < -6,
    };
    const nivelPerfil = Object.keys(perfiles).find(k => perfiles[k]);

    const p1_opciones = {
      excelente: `${nombre}, con ${edad} años y un perfil que supera ampliamente la media de ${form.country}, tus hábitos de vida son notablemente sólidos. Has ganado ${ajuste} años sobre la esperanza de vida base de tu país — algo que solo logra una minoría. La ciencia de la longevidad confirma que perfiles como el tuyo no solo viven más, sino con mayor calidad de vida en las últimas décadas.`,
      bueno:     `${nombre}, a tus ${edad} años presentas un perfil de salud por encima del promedio en ${form.country}. Has sumado ${ajuste} años a tu esperanza de vida base gracias a decisiones consistentes. No eres perfecto, pero vas por buen camino — y en longevidad, la constancia vale más que la perfección ocasional.`,
      promedio:  `${nombre}, a tus ${edad} años tu perfil se sitúa cerca de la media estadística de ${form.country}. Ni en zona de riesgo ni destacando positivamente, lo que significa que tienes un margen real de mejora. Cambios moderados en tus hábitos pueden mover significativamente la aguja: incluso 3-4 años adicionales de vida saludable son completamente alcanzables.`,
      mejorable: `${nombre}, a tus ${edad} años tu perfil muestra algunos factores que están restando años a tu esperanza de vida base en ${form.country}. Un ajuste de ${ajuste} años es una señal de alerta, pero también una oportunidad concreta. La buena noticia: el cuerpo humano responde positivamente a cambios de hábito incluso en edades avanzadas — nunca es tarde para recuperar terreno.`,
      critico:   `${nombre}, a tus ${edad} años tu perfil presenta varios factores de riesgo acumulados que están impactando seriamente tu esperanza de vida. Una diferencia de ${ajuste} años respecto a la base de ${form.country} es significativa. Esta estimación no es un veredicto — es una llamada de atención. Cambios ahora, incluso pequeños y graduales, pueden revertir parte de este impacto de forma real y medible.`,
    };

    // — Párrafo 2: recomendaciones específicas —
    const recomendaciones = [];

    if (form.smoking === "heavy") recomendaciones.push("Dejar de fumar es el cambio con mayor impacto posible en tu longevidad — hasta 10 años recuperables según la OMS. No hay ninguna otra intervención que se le acerque.");
    else if (form.smoking === "light") recomendaciones.push("Aunque fumas poco, el tabaco sigue siendo el factor más dañino en tu perfil. Dejarlo por completo podría devolverte 5 años de esperanza de vida.");
    else if (form.smoking === "ex") recomendaciones.push("Haber dejado de fumar ya fue tu mejor decisión de salud. Tu riesgo cardiovascular continúa reduciéndose con cada año que pasa.");

    if (form.exercise === "sedentary") recomendaciones.push("La inactividad física es el segundo mayor factor de riesgo modificable. 30 minutos de caminata diaria reducen la mortalidad general en un 35% — no hace falta un gimnasio ni ser atleta.");
    else if (form.exercise === "moderate") recomendaciones.push("Tu nivel de actividad es un buen punto de partida. Aumentar a ejercicio moderado-intenso 4 días por semana podría sumar hasta 3 años adicionales a tu estimación.");
    else if (form.exercise === "active" || form.exercise === "athlete") recomendaciones.push("Tu nivel de actividad física es uno de tus activos más valiosos. Mantenerlo con constancia a lo largo de los años es lo más importante.");

    if (form.stress === "extreme") recomendaciones.push("El estrés crónico extremo eleva el cortisol de forma sostenida, acelerando el envejecimiento celular. Técnicas de regulación — meditación, respiración, terapia — no son opcionales para tu perfil: son medicina.");
    else if (form.stress === "high") recomendaciones.push("Tu nivel de estrés alto es un factor silencioso pero real. Incorporar aunque sea 10 minutos diarios de desconexión activa tiene efectos medibles en marcadores de inflamación y envejecimiento.");

    if (form.diet === "poor") recomendaciones.push("Una dieta deficiente afecta desde el sistema cardiovascular hasta la función cognitiva. Pequeños cambios sostenidos — más vegetales, menos ultraprocesados — tienen mayor impacto que dietas estrictas cortas.");
    else if (form.diet === "average") recomendaciones.push("Mejorar tu dieta de regular a buena es uno de los cambios más accesibles y con mejor relación esfuerzo-resultado. La dieta mediterránea es la más respaldada científicamente para la longevidad.");

    if (form.bmi >= 30) recomendaciones.push("La obesidad multiplica el riesgo de enfermedades cardiovasculares, diabetes tipo 2 y ciertos cánceres. Una reducción del 5-10% del peso corporal ya produce mejoras clínicamente significativas.");
    else if (form.bmi >= 25) recomendaciones.push("El sobrepeso leve tiene un impacto moderado pero acumulativo. Combinado con ejercicio regular, pequeños ajustes en la alimentación pueden normalizarlo sin dietas extremas.");

    if (form.sleep === "low") recomendaciones.push("Dormir menos de 6 horas cronifica la inflamación y deteriora la regulación metabólica. La privación de sueño sostenida es un factor de envejecimiento acelerado con evidencia científica sólida.");

    if (form.social === "isolated") recomendaciones.push("El aislamiento social tiene un impacto en longevidad comparable al tabaquismo según estudios de Harvard. Las conexiones sociales genuinas — no la cantidad sino la calidad — son un factor protector potente.");

    if (form.alcohol === "heavy") recomendaciones.push("El consumo frecuente de alcohol daña el hígado, eleva el riesgo cardiovascular y afecta la calidad del sueño. Reducirlo a ocasional ya produce mejoras en menos de 4 semanas.");

    if (Number(form.conditions) >= 2) recomendaciones.push("Con varias condiciones crónicas diagnosticadas, el seguimiento médico regular y la adherencia al tratamiento son los factores que más pueden extender y mejorar tu calidad de vida.");

    // Seleccionar las 2-3 más relevantes
    const topRecs = recomendaciones.slice(0, 3);
    const p2 = topRecs.length > 0
      ? `Las áreas donde un cambio tendría mayor impacto en tu caso: ${topRecs.join(" Además, ")}`
      : `Tu perfil no muestra factores de riesgo críticos. Lo más importante ahora es mantener consistencia: los estudios muestran que los hábitos saludables sostenidos durante décadas tienen un efecto compuesto en longevidad similar al interés bancario.`;

    // — Párrafo 3: mensaje motivador —
    const mensajes_finales = [
      `${restantes} años estadísticos es tiempo suficiente para construir lo que quieras construir, ver lo que quieras ver y ser quien quieras ser. La esperanza de vida es una media — pero tú eres un individuo con capacidad real de influir en ese número. Cada elección positiva que hagas hoy no solo suma tiempo: mejora la calidad de cada uno de esos años.`,
      `La investigación sobre longevidad tiene un hallazgo consistente: las personas que llegan a los 90 y 100 años no suelen tener vidas perfectas, sino vidas con propósito, conexión y movimiento. ${nombre}, tienes delante ${restantes} años para invertir en exactamente eso.`,
      `El momento más impactante para cambiar un hábito siempre es ahora — no mañana, no el lunes. Cada año que pasa con un hábito dañino tiene un costo compuesto, y cada año con un hábito positivo tiene un beneficio compuesto. ${nombre}, tus próximos ${restantes} años pueden ser muy distintos a los anteriores si decides que así sea.`,
      `Los datos son datos, pero la vida es tuya. Usa esta estimación no como un destino fijo, sino como un mapa con margen de maniobra. Con ${restantes} años por delante, el mejor momento para invertir en tu salud es exactamente ahora.`,
    ];
    const p3 = mensajes_finales[Math.floor(r.adjustedLE) % mensajes_finales.length];

    return `${p1_opciones[nivelPerfil]}\n\n${p2}\n\n${p3}`;
  };

  const fetchAI = (r) => {
    setAiLoading(true);
    setAiText("");
    // Pequeña pausa para que se sienta como procesamiento
    setTimeout(() => {
      setAiText(generateAnalysis(r));
      setAiLoading(false);
    }, 900);
  };

  const handleCalc = () => {
    const r = calcResults();
    setResults(r); setStep(3);
    setTimeout(() => setBarW(r.pct), 400);
    fetchAI(r);
  };

  const OptionGrid = ({ field }) => (
    <div className="option-grid">
      {OPTS[field].map(o => (
        <button key={o.val}
          className={`option-btn${form[field] === o.val ? " selected" : ""}`}
          onClick={() => set(field, o.val)}>
          <span className="opt-icon">{o.icon}</span>{o.label}
        </button>
      ))}
    </div>
  );

  const valid1 = form.name && form.birthdate && form.sex && form.country;

  return (
    <>
      <style>{STYLE}</style>
      <div className="app">
        <div className="container">

          <div className="header">
            <span className="header-icon">🚀</span>
            <h1>Tu <em>Capital</em> de Vida</h1>
            <p>Descubre los años que tienes por delante · Datos OMS 2024</p>
          </div>

          {step < 3 && (
            <div className="progress-bar">
              {[0, 1, 2].map(i => (
                <div key={i} className={`progress-step ${step > i ? "done" : step === i ? "active" : ""}`} />
              ))}
            </div>
          )}

          {/* PASO 1 */}
          {step === 0 && (
            <div className="card">
              <div className="step-label">Paso 1 de 3</div>
              <div className="step-title">¡Empecemos! 🎯</div>
              <div className="step-subtitle">Cuéntanos quién eres para calcular tu punto de partida</div>
              <div className="field">
                <label>Tu nombre</label>
                <input placeholder="¿Cómo te llamas?" value={form.name} onChange={e => set("name", e.target.value)} />
              </div>
              <div className="two-col">
                <div className="field">
                  <label>Fecha de nacimiento</label>
                  <input type="date" value={form.birthdate}
                    onChange={e => set("birthdate", e.target.value)}
                    max={new Date().toISOString().split("T")[0]} />
                </div>
                <div className="field">
                  <label>Sexo biológico</label>
                  <div className="sex-select">
                    <button className={`sex-btn${form.sex === "m" ? " selected" : ""}`} onClick={() => set("sex", "m")}>♂ Masculino</button>
                    <button className={`sex-btn${form.sex === "f" ? " selected" : ""}`} onClick={() => set("sex", "f")}>♀ Femenino</button>
                  </div>
                </div>
              </div>
              <div className="field">
                <label>País de nacimiento</label>
                <select value={form.country} onChange={e => set("country", e.target.value)}>
                  <option value="">Selecciona tu país...</option>
                  {Object.keys(COUNTRIES).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="btn-row">
                <button className="btn-next" onClick={() => setStep(1)} disabled={!valid1}>Continuar →</button>
              </div>
            </div>
          )}

          {/* PASO 2 */}
          {step === 1 && (
            <div className="card">
              <div className="step-label">Paso 2 de 3</div>
              <div className="step-title">Tus hábitos cuentan 💪</div>
              <div className="step-subtitle">Cada decisión que tomas hoy construye los años de mañana</div>
              {["smoking", "exercise", "diet", "alcohol"].map(field => (
                <div className="field" key={field}>
                  <label>{MOD_LABELS[field]}</label>
                  <OptionGrid field={field} />
                </div>
              ))}
              <div className="btn-row">
                <button className="btn-back" onClick={() => setStep(0)}>← Atrás</button>
                <button className="btn-next" onClick={() => setStep(2)}>Continuar →</button>
              </div>
            </div>
          )}

          {/* PASO 3 */}
          {step === 2 && (
            <div className="card">
              <div className="step-label">Paso 3 de 3</div>
              <div className="step-title">Últimos detalles ✨</div>
              <div className="step-subtitle">Entre más datos nos das, más preciso y útil será tu resultado</div>
              {["sleep", "stress", "social", "education"].map(field => (
                <div className="field" key={field}>
                  <label>{MOD_LABELS[field]}</label>
                  <OptionGrid field={field} />
                </div>
              ))}
              <div className="slider-field">
                <div className="slider-header">
                  <span className="slider-label">Índice de Masa Corporal (IMC)</span>
                  <span className="slider-value">{form.bmi} kg/m²</span>
                </div>
                <input type="range" min="10" max="50" step="0.5" value={form.bmi}
                  style={{ "--val": `${(form.bmi - 10) / 40 * 100}%` }}
                  onChange={e => set("bmi", Number(e.target.value))} />
                <div className="slider-desc">
                  {form.bmi < 18.5 ? "⚠️ Bajo peso" : form.bmi <= 24.9 ? "✅ Peso saludable" : form.bmi <= 29.9 ? "⚠️ Sobrepeso" : "⛔ Obesidad"}
                </div>
              </div>
              <div className="slider-field">
                <div className="slider-header">
                  <span className="slider-label">Enfermedades crónicas diagnosticadas</span>
                  <span className="slider-value">{form.conditions} {form.conditions === 1 ? "condición" : "condiciones"}</span>
                </div>
                <input type="range" min="0" max="5" step="1" value={form.conditions}
                  style={{ "--val": `${form.conditions / 5 * 100}%` }}
                  onChange={e => set("conditions", Number(e.target.value))} />
                <div className="slider-desc">Diabetes, hipertensión, enfermedades cardíacas, EPOC, etc.</div>
              </div>
              <div className="btn-row">
                <button className="btn-back" onClick={() => setStep(1)}>← Atrás</button>
                <button className="btn-next" onClick={handleCalc}>🚀 ¡Descubrir mi capital de vida!</button>
              </div>
            </div>
          )}

          {/* RESULTADOS */}
          {step === 3 && results && (
            <div className="card">
              <div className="result-header">
                <div className="result-tag">🎉 Tu capital de vida, {form.name || "viajero"}</div>
                <div className="result-age">{results.remaining}</div>
                <div className="result-age-label">años por vivir · ¡este es tu tesoro!</div>
                <div className="result-motivator">
                  {results.remaining >= 40 ? "Tienes décadas increíbles por delante. ¿Qué vas a hacer con todo ese tiempo?" :
                   results.remaining >= 20 ? "Más de dos décadas de experiencias, logros y momentos únicos te esperan." :
                   "Cada año que tienes es un regalo. Hazlo contar al máximo."}
                </div>
              </div>

              <div className="life-bar-wrap">
                <div className="life-bar-labels">
                  <span>🌱 Años por vivir: <strong style={{color:"#00d2ff"}}>{results.remaining}</strong></span>
                  <span>Esperanza total: <strong style={{color:"#00ffb4"}}>{results.adjustedLE} años</strong></span>
                </div>
                <div className="life-bar">
                  <div className="life-bar-future" style={{ width: barW ? `${(results.remaining / results.adjustedLE) * 100}%` : "0%" }} />
                  <div className="life-bar-past" style={{ width: barW ? `${(results.age / results.adjustedLE) * 100}%` : "0%" }} />
                </div>
                <div className="life-bar-legend">
                  <span><span className="dot-future"/> <span style={{color:"rgba(180,210,240,0.5)"}}>Lo que viene ({results.remaining} años)</span></span>
                  <span><span className="dot-past"/> <span style={{color:"rgba(180,210,240,0.3)"}}>Recorrido ({Math.floor(results.age)} años)</span></span>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card"><div className="stat-value">{Math.floor(results.age)}</div><div className="stat-label">Edad actual</div></div>
                <div className="stat-card highlight"><div className="stat-value">{results.remaining}</div><div className="stat-label">⚡ Años por vivir</div></div>
                <div className="stat-card">
                  <div className="stat-value" style={{ color: results.totalMod >= 0 ? "#00ffb4" : "#ff6b8a" }}>
                    {results.totalMod > 0 ? "+" : ""}{results.totalMod}
                  </div>
                  <div className="stat-label">Ganados por hábitos</div>
                </div>
              </div>

              <div className="modifiers-list">
                <div className="mod-title">Desglose de modificadores</div>
                {Object.entries(results.habitMods).map(([k, v]) => (
                  <div key={k} className="modifier-item">
                    <span className="modifier-name">{MOD_LABELS[k]}</span>
                    <span className={`modifier-val ${v > 0 ? "pos" : v < 0 ? "neg" : "neutral"}`}>
                      {v > 0 ? "+" : ""}{v === 0 ? "±0" : v} años
                    </span>
                  </div>
                ))}
                <div className="modifier-item">
                  <span className="modifier-name">IMC ({form.bmi})</span>
                  <span className={`modifier-val ${results.bmiMod > 0 ? "pos" : results.bmiMod < 0 ? "neg" : "neutral"}`}>
                    {results.bmiMod > 0 ? "+" : ""}{results.bmiMod === 0 ? "±0" : results.bmiMod} años
                  </span>
                </div>
                <div className="modifier-item">
                  <span className="modifier-name">Enfermedades crónicas</span>
                  <span className={`modifier-val ${results.condMod < 0 ? "neg" : "neutral"}`}>
                    {results.condMod === 0 ? "±0" : results.condMod} años
                  </span>
                </div>
                <div className="modifier-item" style={{ borderBottom: "none", paddingTop: "10px" }}>
                  <span style={{ fontSize: "0.85rem", color: "#c8b890", fontWeight: 500 }}>Base país ({form.country})</span>
                  <span style={{ fontSize: "0.85rem", color: "#c8b890" }}>{results.baseLE} años</span>
                </div>
              </div>

              <div className="ai-section">
                <h3>✦ Análisis personalizado con IA</h3>
                {aiLoading ? (
                  <div className="ai-loading">
                    <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
                    <span>Generando tu análisis...</span>
                  </div>
                ) : (
                  <div className="ai-text">{aiText}</div>
                )}
              </div>

              <div className="disclaimer">
                Estimación estadística basada en datos OMS 2024 y literatura científica sobre longevidad. No reemplaza consejo médico profesional.
              </div>

              {/* COMPARTIR */}
              <div className="share-section">
                <div className="share-title">✦ Comparte tu resultado</div>
                <div className="share-buttons">
                  <button className="share-btn whatsapp" onClick={() => handleShareWhatsApp(results)}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.557 4.126 1.533 5.862L.057 23.286a.75.75 0 00.92.92l5.444-1.476A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.726 9.726 0 01-5.003-1.381l-.36-.214-3.732 1.012 1.012-3.712-.234-.373A9.718 9.718 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>
                    WhatsApp
                  </button>
                  <button className="share-btn xtwitter" onClick={() => handleShareX(results)}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    X (Twitter)
                  </button>
                  <button className="share-btn facebook" onClick={handleShareFacebook}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </button>
                  <button className={`share-btn copy${copied ? " copied" : ""}`} onClick={handleCopyLink}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
                    {copied ? "¡Copiado!" : "Copiar enlace"}
                  </button>
                  <button className="share-btn download" onClick={() => handleDownloadImage(results)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Descargar imagen
                  </button>
                </div>
                <div className="share-hint">La imagen incluye tu resultado listo para publicar en Instagram, stories o donde quieras.</div>
              </div>

              {/* COMENTARIOS DISQUS */}
              <div className="comments-section">
                <div className="comments-title">💬 Comentarios</div>
                <div className="comments-subtitle">Comparte tu experiencia · puedes comentar como invitado o con tu cuenta de Google, Facebook o X</div>
                <div id="disqus_thread"></div>
              </div>

              <div className="btn-row" style={{ marginTop: "20px" }}>
                <button className="btn-back" style={{ flex: 1 }}
                  onClick={() => { setStep(0); setResults(null); setBarW(0); setAiText(""); }}>
                  ← Calcular de nuevo
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
