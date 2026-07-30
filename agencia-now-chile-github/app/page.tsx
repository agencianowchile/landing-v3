"use client";

import { FormEvent, useState } from "react";

const pains = [
  { n: "01", title: "Sin método", text: "Inviertes en anuncios, pero cada campaña parte de cero y nadie puede explicar qué está funcionando." },
  { n: "02", title: "Creativos que no convierten", text: "Tus piezas se ven bien, pero no detienen el scroll ni atraen conversaciones con intención de compra." },
  { n: "03", title: "Proveedores sin dirección", text: "Tienes diseñador, trafficker o productora, pero nadie conecta las partes con una meta comercial." },
  { n: "04", title: "Métricas impredecibles", text: "Suben los likes, baja la claridad. No sabes cuántos leads necesitas ni cuánto te cuesta conseguirlos." },
];

const pillars = [
  ["01", "Investigación y análisis", "Entendemos tu oferta, mercado y comprador ideal antes de poner un peso en pauta."],
  ["02", "Testeo constante de creativos", "Probamos hooks, guiones y formatos para encontrar el mensaje que genera respuesta real."],
  ["03", "Estrategia y optimización", "Medimos la calidad del lead, ajustamos el embudo y escalamos lo que sí mueve ingresos."],
];

const proofCases = [
  {
    name: "Creative Match Engine",
    label: "Coaching y consultoría · High ticket",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    quote: "Encontramos ese creativo perfecto: un guion que conecta con el dolor y atrae personas que sí quieren buscar una solución.",
    mediaLabel: "Testimonio de cliente · resultado validado",
    stats: [["+130 mil", "Seguidores"], ["+$180.000 USD", "Generados"], ["$30.000 USD", "Invertidos en Ads"]],
    generative: false,
  },
  {
    name: "Generative Hook Lab",
    label: "Sistema generativo para anuncios",
    photo: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85",
    quote: "Convertimos una sola idea en múltiples hooks, guiones y ángulos de prueba para encontrar más rápido el mensaje que mueve la campaña.",
    mediaLabel: "IA creativa · hooks y variaciones",
    stats: [["Hooks", "Nuevas ideas"], ["Guiones", "Listos para testear"], ["Ángulos", "Para optimizar"]],
    generative: true,
  },
];

const CONTACT_EMAIL = "agencianowchile@gmail.com";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const message = [
      "Nueva solicitud de asesoría desde Agencia Now Chile",
      `Nombre: ${formData.get("name")}`,
      `Empresa: ${formData.get("company")}`,
      `Email: ${formData.get("email")}`,
      `WhatsApp: ${formData.get("whatsapp")}`,
      `Presupuesto mensual: ${formData.get("budget")}`,
    ].join("\n");
    const subject = "Nueva solicitud de asesoría — Agencia Now Chile";
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    setSent(true);
  }

  return (
    <main>
      <header className="site-header">
        <a className="mini-brand" href="#inicio" aria-label="Agencia Now Chile inicio">
          <span>NOW</span><small>Chile</small>
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
          <a href="#metodo" onClick={() => setMenuOpen(false)}>Método</a>
          <a href="#problema" onClick={() => setMenuOpen(false)}>El problema</a>
          <a className="nav-button" href="#contacto" onClick={() => setMenuOpen(false)}>Hablemos</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir navegación">{menuOpen ? "×" : "☰"}</button>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="hero-topline"><span className="eyebrow dark">Agencia de performance · Chile</span><span className="hero-note">Publicidad con dirección comercial ↗</span></div>
        <div className="video-block" aria-label="Video de presentación de Agencia Now Chile" data-wistia-id="9hcd1dv85p">
          <div className="video-top"><span>01 / Mira cómo funciona</span><span>Video de presentación</span></div>
          <div className="video-screen wistia-screen"><iframe src="https://fast.wistia.net/embed/iframe/9hcd1dv85p" title="Video de presentación de Agencia Now Chile" allow="autoplay; fullscreen" allowFullScreen /></div>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>Atrae leads calificados <em>en menos de 90 días.</em></h1>
            <p className="hero-lead">Si inviertes en publicidad pero recibes prospectos que no compran, no necesitas más ruido. Necesitas un sistema que conecte anuncios, creativos y ventas.</p>
            <div className="hero-actions"><a className="button primary" href="#contacto">Quiero leads calificados <span>↗</span></a><a className="text-link" href="#metodo">Conoce el método <span>↓</span></a></div>
            <div className="proof-strip"><span>✓ Oferta clara</span><span>✓ Mensaje testeado</span><span>✓ Optimización semanal</span></div>
          </div>
          <div className="hero-visual">
            <div className="signal-card"><span className="signal-dot" /> Business and Ads Accelerator <b>activo</b></div>
            <div className="hero-orb"><span>leads<br /><b>de calidad</b></span><i>+</i><span>crecimiento<br /><b>predecible</b></span></div>
            <div className="hero-sticker">90<br /><small>días</small></div>
            <div className="hero-caption">Una estrategia que se entiende, se mide y se puede escalar.</div>
          </div>
        </div>
      </section>

      <section className="value-section section-shell" id="metodo">
        <div className="section-intro"><span className="eyebrow">El sistema</span><h2>Más oportunidades.<br /><em>Menos improvisación.</em></h2></div>
        <div className="value-copy"><p className="large-copy">Business and Ads Accelerator combina la creatividad que atrae con la estrategia que filtra. Así tu equipo comercial recibe conversaciones con contexto, intención y potencial.</p><a className="arrow-link" href="#contacto">Quiero construir mi sistema <span>↗</span></a></div>
        <div className="method-marquee"><span>ANUNCIOS</span><i>+</i><span>CREATIVOS</span><i>+</i><span>GUIONES</span><i>+</i><span>EDICIÓN</span><i>+</i><span>CAMPAÑAS</span><i>+</i><span>FILTROS</span><i>+</i><span>OPTIMIZACIÓN</span></div>
      </section>

      <section className="problem-section section-shell" id="problema">
        <div className="section-label-row"><span className="eyebrow">La realidad</span><span className="side-note">Esto no se arregla con “poner más presupuesto”.</span></div>
        <div className="problem-heading"><h2>Cuando la pauta<br /><em>no trae negocio.</em></h2><p>El problema no siempre es el canal. Es lo que pasa antes, durante y después de hacer clic.</p></div>
        <div className="pain-grid">{pains.map((pain) => <article className="pain-card" key={pain.n}><span className="card-number">{pain.n}</span><div><h3>{pain.title}</h3><p>{pain.text}</p></div><span className="card-arrow">↗</span></article>)}</div>
      </section>

      <section className="pillars-section section-shell">
        <div className="section-label-row"><span className="eyebrow dark">Cómo lo hacemos</span><span className="side-note">Diseñado para aprender rápido y crecer con criterio.</span></div>
        <div className="pillars-layout"><div><h2>El método tiene<br /><em>tres movimientos.</em></h2><p>Una operación de performance no se trata de adivinar. Se trata de investigar, probar y optimizar con velocidad.</p></div><div className="pillar-list">{pillars.map((pillar) => <article key={pillar[0]}><span>{pillar[0]}</span><div><h3>{pillar[1]}</h3><p>{pillar[2]}</p></div><b>↗</b></article>)}</div></div>
      </section>

      <section className="client-proof-section section-shell">
        <style>{`.client-proof-section{background:linear-gradient(135deg,#08121b 0%,#0e1632 52%,#17165e 100%);color:#fff;border-radius:44px;padding-top:82px;padding-bottom:82px;overflow:hidden}.client-proof-heading{text-align:center}.client-proof-heading .eyebrow{color:#d9d3ff;border-color:#5d5c9f}.client-proof-heading h2{font:600 clamp(38px,5vw,66px)/.98 var(--display);letter-spacing:-.06em;margin:20px 0 13px}.client-proof-heading h2 em{font-style:normal;color:#7b88ff}.client-proof-heading p{max-width:450px;margin:0 auto;color:#aab2cc;font-size:13px;line-height:1.5}.client-proof-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:46px}.client-proof-card{border:1px solid #3b4564;border-radius:24px;background:#050a12b8;overflow:hidden}.client-proof-main{display:grid;grid-template-columns:.9fr 1.1fr;gap:25px;padding:25px}.client-proof-media{min-height:180px;border-radius:15px;background:radial-gradient(circle at 78% 25%,#536bff,transparent 32%),linear-gradient(135deg,#111a44,#060913);display:grid;place-items:center;position:relative;overflow:hidden}.client-proof-media.is-generative{background:radial-gradient(circle at 70% 30%,#9a54ff,transparent 23%),radial-gradient(circle at 30% 70%,#ff796a,transparent 20%),linear-gradient(135deg,#21104d,#060913)}.client-proof-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.8;filter:saturate(.85)}.client-proof-photo-shade{position:absolute;inset:0;background:linear-gradient(180deg,#07102218 20%,#071022d9 100%);z-index:1}.client-proof-media:after{content:"";position:absolute;inset:0;background-image:linear-gradient(#ffffff0c 1px,transparent 1px),linear-gradient(90deg,#ffffff0c 1px,transparent 1px);background-size:27px 27px;z-index:2}.client-proof-media small{position:absolute;left:14px;bottom:12px;color:#c6cbea;font-size:9px;z-index:3}.client-proof-play{position:relative;z-index:3;width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:#ff796a;color:#10152a;padding-left:3px}.generative-badge{position:absolute;right:12px;top:12px;color:#fff;background:#8d52ffcc;border:1px solid #ffffff55;border-radius:99px;padding:5px 8px;font:600 8px var(--display);letter-spacing:.06em;z-index:3}.client-proof-copy{align-self:center}.client-proof-stars{color:#ffc928;letter-spacing:2px;font-size:14px}.client-proof-copy h3{font:600 22px var(--display);margin:12px 0 0}.client-proof-label{display:block;color:#7b88ff;font-size:10px;margin-top:6px}.client-proof-copy p{color:#c1c7db;font-size:13px;line-height:1.5;margin:13px 0}.client-proof-cta{display:inline-flex;border:1px solid #6477ff;border-radius:99px;padding:10px 15px;color:#fff;font:600 11px var(--display)}.client-proof-stats{border-top:1px solid #34405e;display:grid;grid-template-columns:repeat(3,1fr);padding:20px 25px;gap:12px}.client-proof-stats strong,.client-proof-stats span{display:block}.client-proof-stats strong{font:600 19px var(--display);color:#fff}.client-proof-stats span{color:#9fa9c3;font-size:10px;margin-top:5px}.client-proof-footnote{text-align:center;color:#8993b0;font-size:10px;line-height:1.5;margin:24px auto 0;max-width:780px}@media(max-width:760px){.client-proof-section{border-radius:30px;padding-top:60px;padding-bottom:60px}.client-proof-grid{grid-template-columns:1fr}.client-proof-main{grid-template-columns:1fr}.client-proof-media{min-height:150px}}`}</style>
        <div className="client-proof-heading"><span className="eyebrow">Casos y testimonios</span><h2>Lo que construimos<br /><em>se puede mostrar.</em></h2><p>Un espacio listo para sumar videos, testimonios y métricas reales cuando estén autorizados.</p></div>
        <div className="client-proof-grid">
          {proofCases.map((item) => <article className="client-proof-card" key={item.name}><div className="client-proof-main"><div className={`client-proof-media${item.generative ? " is-generative" : ""}`}><img className="client-proof-photo" src={item.photo} alt={`Foto provisional de ${item.name}`} /><div className="client-proof-photo-shade" /><div className="client-proof-play">▶</div><small>{item.mediaLabel}</small>{item.generative && <span className="generative-badge">✦ GENERATIVE</span>}</div><div className="client-proof-copy"><div className="client-proof-stars">★★★★★</div><h3>{item.name}</h3><strong className="client-proof-label">{item.label}</strong><p>“{item.quote}”</p><a className="client-proof-cta" href="#contacto">Quiero una asesoría ↗</a></div></div><div className="client-proof-stats">{item.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></article>)}
        </div>
        <p className="client-proof-footnote">El primer caso usa resultados compartidos por el cliente. El segundo muestra el sistema generativo que podemos activar para producir y testear nuevas ideas.</p>
      </section>

      <section className="qualify-section section-shell"><div className="qualify-card" style={{ background: "#e8e2ff" }}><div><span className="eyebrow dark">Para quién es</span><h2>Si ya tienes algo que vender, podemos ayudarte a vender <em>más.</em></h2></div><div className="qualify-list"><p><b style={{ background: "var(--navy)" }}>01</b> Oferta validada o lista para validarse</p><p><b style={{ background: "var(--navy)" }}>02</b> VSL Funnel existente o preparado para construir</p><p><b style={{ background: "var(--navy)" }}>03</b> Equipo dispuesto a responder y cerrar</p></div></div></section>

      <section className="contact-section section-shell" id="contacto"><div className="contact-copy"><span className="eyebrow dark">Siguiente paso</span><h2>Deja de comprar<br />clics. Empieza a<br /><em>comprar oportunidades.</em></h2><p>Agenda una asesoría gratuita y revisemos si Business and Ads Accelerator tiene sentido para tu negocio.</p><div className="contact-note">Trabajamos con negocios que ya tienen una oferta validada y un VSL Funnel o están preparados para construirlo.</div></div><div className="form-card">{sent ? <div className="success-state"><span>✓</span><h3>Solicitud recibida.</h3><p>Gracias. Revisaremos tu información y te contactaremos para coordinar la asesoría.</p></div> : <form onSubmit={submit}><div className="form-heading"><span>Asesoría gratuita</span><b>15 min para detectar oportunidades</b></div><label>Nombre<input name="name" placeholder="Tu nombre" required /></label><label>Empresa<input name="company" placeholder="Nombre de tu empresa" required /></label><label>Email<input name="email" type="email" placeholder="tu@email.com" required /></label><label>WhatsApp<input name="whatsapp" placeholder="+56 9..." required /></label><label className="full">Presupuesto mensual aproximado<select name="budget" required defaultValue=""><option value="" disabled>Selecciona un rango</option><option>Menos de $500.000</option><option>$500.000 - $1.000.000</option><option>Más de $1.000.000</option><option>Aún no lo sé</option></select></label><button className="button primary full" type="submit">Quiero una asesoría <span>↗</span></button></form>}</div></section>

      <footer className="site-footer"><div className="footer-logo"><span>NOW</span><small>Business &amp; ads.</small></div><span>Performance, marketing y creatividad desde Chile.</span><a href="#inicio">Volver arriba ↑</a></footer>
    </main>
  );
}
