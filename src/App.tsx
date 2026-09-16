import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight, Bath, BriefcaseBusiness, Building2, Check, ChevronDown,
  ChevronLeft, ChevronRight, Flame, Hammer, Menu, Phone, ShieldCheck,
  Sparkles, Upload, Users, X, Zap
} from 'lucide-react'

const images = {
  hero: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=2200&q=88',
  bath: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85',
  renovation: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  heatpump: 'https://images.unsplash.com/photo-1631545806609-53c239b8f531?auto=format&fit=crop&w=1400&q=85',
  heating: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1400&q=85',
  projectA: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=85',
  projectB: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=1400&q=85',
  team: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1500&q=85',
}

const services = [
  { icon: Bath, kicker: 'BAD', title: 'Badsanierung', text: 'Von der gezielten Teilsanierung bis zum kompletten neuen Bad — durchdacht, koordiniert und sauber umgesetzt.', image: images.bath, href: '#badsanierung' },
  { icon: Building2, kicker: 'RAUM', title: 'Komplettsanierung', text: 'Wohnungen und Häuser aus einer Hand modernisieren. Mit klarer Planung, festen Abläufen und einem Ansprechpartner.', image: images.renovation, href: '#sanierung' },
  { icon: Zap, kicker: 'ENERGIE', title: 'Wärmepumpen', text: 'Technisch fundierte Beratung, Planung und Installation — passend zu Gebäude, Heizflächen und Nutzung.', image: images.heatpump, href: '#waermepumpe' },
  { icon: Flame, kicker: 'SERVICE', title: 'Heizung & Kundendienst', text: 'Modernisierung, Wartung, Diagnose und Reparatur für zuverlässige Wärme im Alltag.', image: images.heating, href: '#heizung' },
]

const quizSteps = [
  { title: 'Was möchten Sie modernisieren?', options: ['Komplettbad', 'Teilbad', 'Wanne raus, Dusche rein', 'Barrierefreies Bad'] },
  { title: 'Um welche Immobilie geht es?', options: ['Einfamilienhaus', 'Mehrfamilienhaus', 'Eigentumswohnung', 'Mietwohnung'] },
  { title: 'Wie nutzen Sie die Immobilie?', options: ['Ich bin Eigentümer:in', 'Ich bin Vermieter:in', 'Ich bin Mieter:in'] },
  { title: 'Wann soll es losgehen?', options: ['So bald wie möglich', 'In 1–3 Monaten', 'In 3–6 Monaten', 'Später / noch offen'] },
  { title: 'Welches Budget planen Sie?', options: ['Bis 15.000 €', '15.000–25.000 €', '25.000–40.000 €', 'Noch offen'] },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [jobOpen, setJobOpen] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const [compare, setCompare] = useState(56)

  useEffect(() => {
    if (sessionStorage.getItem('job-popup-seen')) return
    const timer = window.setTimeout(() => setJobOpen(true), 5500)
    return () => window.clearTimeout(timer)
  }, [])

  const closeJob = () => { setJobOpen(false); sessionStorage.setItem('job-popup-seen', '1') }
  const progress = useMemo(() => ((step + 1) / (quizSteps.length + 1)) * 100, [step])
  const selectAnswer = (answer: string) => {
    const next = [...answers]; next[step] = answer; setAnswers(next)
    if (step < quizSteps.length - 1) setTimeout(() => setStep(step + 1), 180)
  }

  return <>
    <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Raumwerk Startseite">
        <span className="brand-mark">R</span><span>RAUMWERK<small>Sanierung & Haustechnik</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Hauptnavigation">
        <a href="#top">Startseite</a>
        <div className="nav-dropdown"><button>Leistungen <ChevronDown size={15}/></button><div className="dropdown-panel">
          {services.map(s => <a href={s.href} key={s.title}><s.icon size={20}/><span>{s.title}<small>{s.kicker}</small></span></a>)}
        </div></div>
        <a href="#ueber-uns">Über uns</a><a href="#karriere">Karriere</a><a href="#kontakt">Kontakt</a>
      </nav>
      <a className="header-call" href="tel:+490000000000"><Phone size={18}/><span>Direkt anrufen<small>Kontaktdaten folgen</small></span></a>
      <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Menü öffnen"><Menu/></button>
    </header>

    {menuOpen && <div className="mobile-menu" role="dialog" aria-modal="true"><button className="close" onClick={()=>setMenuOpen(false)} aria-label="Menü schließen"><X/></button>
      <div className="brand inverse"><span className="brand-mark">R</span><span>RAUMWERK<small>Sanierung & Haustechnik</small></span></div>
      <nav>{['Startseite','Leistungen','Über uns','Karriere','Kontakt'].map(x=><a key={x} onClick={()=>setMenuOpen(false)} href={x==='Startseite'?'#top':`#${x.toLowerCase().replace(' ','-').replace('ü','ue')}`}>{x}<ArrowRight/></a>)}</nav>
      <p>Persönlich. Verlässlich. Regional.</p>
    </div>}

    <main id="main-content">
      <section className="hero" id="top">
        <img src={images.hero} alt="Modernes helles Badezimmer mit Naturstein und Holz" />
        <div className="hero-shade"/>
        <div className="hero-content">
          <p className="eyebrow light"><span/>SANIERUNG & HAUSTECHNIK IN NRW</p>
          <h1>Räume, die sich<br/><em>richtig anfühlen.</em></h1>
          <p className="hero-copy">Bad, Wohnen und Wärme aus einer Hand — persönlich geplant und präzise umgesetzt.</p>
          <div className="hero-actions"><button className="button primary" onClick={()=>setQuizOpen(true)}>Projekt starten <ArrowRight/></button><a className="text-link light" href="#leistungen">Leistungen entdecken <ChevronDown/></a></div>
        </div>
        <div className="hero-proof"><ShieldCheck/><div><b>Meisterlich koordiniert</b><span>Ein Ansprechpartner. Klare Abläufe.</span></div></div>
        <div className="scroll-label">SCROLLEN <span/></div>
      </section>

      <section className="quick-start" aria-label="Projektanfrage">
        <div><p className="eyebrow">IN 2 MINUTEN ZUR ERSTEN EINSCHÄTZUNG</p><h2>Was dürfen wir für Sie verändern?</h2></div>
        <div className="quick-options">{services.map(s=><button key={s.title} onClick={()=>setQuizOpen(true)}><s.icon/><span>{s.title}</span><ArrowRight/></button>)}</div>
      </section>

      <section className="section intro" id="leistungen">
        <div className="section-heading"><div><p className="eyebrow"><span/>UNSERE LEISTUNGEN</p><h2>Alles für ein Zuhause,<br/>das zu Ihnen passt.</h2></div><p>Wir verbinden Gestaltung, Handwerk und Haustechnik zu Lösungen, die langfristig funktionieren — ohne unnötige Umwege.</p></div>
        <div className="service-grid">{services.map((s,i)=><article className={`service-card ${i===0?'featured':''}`} id={s.href.slice(1)} key={s.title}>
          <img src={s.image} alt="" loading="lazy"/><div className="card-overlay"/><div className="service-index">0{i+1}</div><div className="service-content"><p>{s.kicker}</p><h3>{s.title}</h3><span>{s.text}</span><a href="#kontakt" aria-label={`${s.title} anfragen`}>Mehr erfahren <ArrowRight/></a></div>
        </article>)}</div>
      </section>

      <section className="section transformation" id="sanierung">
        <div className="transformation-copy"><p className="eyebrow"><span/>EIN NEUER RAUM</p><h2>Der Unterschied<br/>wird spürbar.</h2><p>Gute Sanierung beginnt nicht mit Fliesen, sondern mit Zuhören. Wir planen Funktion, Atmosphäre und Technik als ein Ganzes.</p><ul><li><Check/>Individuelle Planung vor Ort</li><li><Check/>Koordination aller Gewerke</li><li><Check/>Transparente Schritte und Kosten</li></ul><button className="button dark" onClick={()=>setQuizOpen(true)}>Mein Projekt besprechen <ArrowRight/></button></div>
        <div className="compare" style={{'--split': `${compare}%`} as React.CSSProperties}>
          <img className="after" src={images.projectA} alt="Modernisiertes Badezimmer" loading="lazy"/><div className="before"><img src="https://images.unsplash.com/photo-1564540574859-0dfb63985953?auto=format&fit=crop&w=1400&q=80" alt="Badezimmer vor der Sanierung" loading="lazy"/></div>
          <span className="label before-label">VORHER</span><span className="label after-label">NACHHER</span><div className="compare-line"><span><ChevronLeft/><ChevronRight/></span></div>
          <input aria-label="Vorher-Nachher Vergleich" type="range" min="8" max="92" value={compare} onChange={e=>setCompare(+e.target.value)}/>
        </div>
      </section>

      <section className="section process">
        <div className="section-heading"><div><p className="eyebrow"><span/>SO ARBEITEN WIR</p><h2>Klarer Prozess.<br/>Gutes Ergebnis.</h2></div><p>Sie wissen zu jedem Zeitpunkt, was als Nächstes passiert. Wir halten Wege kurz, Entscheidungen nachvollziehbar und Baustellen organisiert.</p></div>
        <div className="process-grid">{[
          ['01','Kennenlernen','Wünsche, Rahmen und Immobilie in einem ersten Gespräch verstehen.'],
          ['02','Vor-Ort-Termin','Bestand aufnehmen, Möglichkeiten prüfen und ehrlich beraten.'],
          ['03','Planung & Angebot','Material, Technik, Ablauf und Kosten nachvollziehbar festlegen.'],
          ['04','Umsetzung','Koordiniert ausführen, sauber arbeiten und persönlich übergeben.']
        ].map(([n,t,d])=><article key={n}><span>{n}</span><div className="process-icon">{n==='01'?<Users/>:n==='02'?<Bath/>:n==='03'?<Sparkles/>:<Hammer/>}</div><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section className="energy" id="waermepumpe"><div className="energy-image"><img src={images.heatpump} alt="Wärmepumpe neben einem modernen Wohnhaus"/><span>ENERGIE<br/>NEU<br/>DENKEN.</span></div><div className="energy-copy"><p className="eyebrow light"><span/>WÄRMEPUMPEN</p><h2>Technik, die zum<br/>Gebäude passt.</h2><p>Keine pauschale Geräteempfehlung: Wir betrachten Wärmebedarf, Heizflächen, Vorlauftemperatur, Aufstellung und Nutzung zusammen.</p><div className="energy-points"><span><b>01</b>Bestand prüfen</span><span><b>02</b>System planen</span><span><b>03</b>Sauber installieren</span><span><b>04</b>Verständlich einweisen</span></div><a className="button sand" href="#kontakt">Wärmepumpe anfragen <ArrowRight/></a><small>Fördermöglichkeiten werden zum Projektzeitpunkt sachlich geprüft. Keine Förderzusage.</small></div></section>

      <section className="section projects"><div className="section-heading"><div><p className="eyebrow"><span/>AUSGEWÄHLTE PROJEKTE</p><h2>Handwerk, das<br/>man gerne zeigt.</h2></div><a className="text-link" href="#kontakt">Projekt anfragen <ArrowRight/></a></div><div className="project-grid"><figure><img src={images.projectB} alt="Minimalistisches Badezimmer in Naturtönen"/><figcaption><span>BADSANIERUNG · NRW</span><b>Weniger Fugen. Mehr Ruhe.</b></figcaption></figure><figure><img src={images.renovation} alt="Heller modernisierter Wohnraum"/><figcaption><span>KOMPLETTSANIERUNG · NRW</span><b>Bestand neu gedacht.</b></figcaption></figure></div></section>

      <section className="about" id="ueber-uns"><div className="about-copy"><p className="eyebrow light"><span/>ÜBER UNS</p><h2>Verantwortung beginnt<br/>beim ersten Gespräch.</h2><p>Wir stehen für ehrliche Beratung, sorgfältige Planung und saubere Ausführung. Eigene Fachkräfte und ausgewählte Partner arbeiten als eingespieltes Team.</p><div className="facts"><div><b>1</b><span>Ansprechpartner<br/>für Ihr Projekt</span></div><div><b>4</b><span>Leistungsbereiche<br/>aus einer Hand</span></div></div><a className="button outline-light" href="#kontakt">Uns kennenlernen <ArrowRight/></a></div><img src={images.team} alt="Handwerker bei der sorgfältigen Arbeit"/></section>

      <section className="career section" id="karriere"><div><p className="eyebrow"><span/>KARRIERE</p><h2>Gutes Handwerk<br/>braucht gute Menschen.</h2></div><div className="job-card"><BriefcaseBusiness/><div><span>AKTUELL GESUCHT</span><h3>Anlagenmechaniker:in SHK</h3><p>Für Sanierung, Heizung und Kundendienst in NRW. Kollegiales Team, moderne Arbeitsmittel und klare Abläufe.</p></div><a className="button dark" href="mailto:karriere@beispiel.de">Jetzt bewerben <ArrowRight/></a></div></section>

      <section className="contact" id="kontakt"><div><p className="eyebrow light"><span/>IHR PROJEKT</p><h2>Erzählen Sie uns,<br/>was Sie vorhaben.</h2><p>Ein paar Angaben genügen. Wir melden uns persönlich und klären gemeinsam die nächsten sinnvollen Schritte.</p><button className="button sand" onClick={()=>setQuizOpen(true)}>Projekt-Check starten <ArrowRight/></button></div><div className="contact-note"><Phone/><span>Lieber direkt sprechen?</span><b>Kontaktdaten werden vor Veröffentlichung ergänzt</b></div></section>
    </main>

    <footer><div className="brand inverse"><span className="brand-mark">R</span><span>RAUMWERK<small>Sanierung & Haustechnik</small></span></div><div><span>NAVIGATION</span><a href="#leistungen">Leistungen</a><a href="#ueber-uns">Über uns</a><a href="#karriere">Karriere</a><a href="#kontakt">Kontakt</a></div><div><span>RECHTLICHES</span><a href="#">Impressum</a><a href="#">Datenschutz</a><a href="#">Cookie-Einstellungen</a></div><div><span>REGION</span><p>NRW<br/>Genaues Einsatzgebiet folgt</p></div><small>© 2026 Raumwerk. Konzeptdarstellung — Kontaktdaten und Bildrechte vor Launch finalisieren.</small></footer>

    {jobOpen && <div className="job-popup" role="dialog" aria-modal="true" aria-labelledby="job-title"><button onClick={closeJob} aria-label="Schließen"><X/></button><p>AKTUELLE</p><h2 id="job-title">Jobangebote</h2><span>Werde Teil eines Teams, das Qualität sichtbar macht.</span><a href="#karriere" onClick={closeJob}>Offene Stelle ansehen <ArrowRight/></a></div>}

    {quizOpen && <div className="quiz-overlay" role="dialog" aria-modal="true" aria-labelledby="quiz-title"><div className="quiz-modal"><button className="quiz-close" onClick={()=>setQuizOpen(false)} aria-label="Projekt-Check schließen"><X/></button>
      {!finished ? <>{<div className="quiz-top"><div><span>PROJEKT-CHECK</span><b>{step+1} / {quizSteps.length+1}</b></div><div className="progress"><i style={{width:`${progress}%`}}/></div></div>}
        {step < quizSteps.length ? <div className="quiz-body"><p>Damit wir Sie passend beraten können</p><h2 id="quiz-title">{quizSteps[step].title}</h2><div className="quiz-options">{quizSteps[step].options.map((o,i)=><button key={o} className={answers[step]===o?'selected':''} onClick={()=>selectAnswer(o)}><span>{String.fromCharCode(65+i)}</span>{o}<ArrowRight/></button>)}</div></div>:
        <form className="quiz-body" onSubmit={e=>{e.preventDefault();setFinished(true)}}><p>Fast geschafft</p><h2>Wohin dürfen wir uns melden?</h2><div className="form-grid"><label>Name<input required placeholder="Vor- und Nachname"/></label><label>Telefon<input required type="tel" placeholder="+49 …"/></label><label>E-Mail<input required type="email" placeholder="name@beispiel.de"/></label><label>Postleitzahl<input required inputMode="numeric" pattern="[0-9]{5}" placeholder="5-stellige PLZ"/></label></div><label className="upload"><Upload/>Fotos der Ausgangssituation hinzufügen <input type="file" multiple accept="image/*,.pdf"/></label><label className="consent"><input required type="checkbox"/>Ich stimme der Verarbeitung meiner Angaben gemäß der Datenschutzerklärung zu.</label><button className="button dark" type="submit">Anfrage vorbereiten <ArrowRight/></button><small>Prototyp: Der Versand wird nach Bereitstellung von E-Mail/CRM angebunden.</small></form>}
        <div className="quiz-nav"><button disabled={step===0} onClick={()=>setStep(Math.max(0,step-1))}><ChevronLeft/> Zurück</button>{step===quizSteps.length-1&&<button onClick={()=>setStep(step+1)}>Kontaktdaten <ArrowRight/></button>}</div></>:
        <div className="success"><span><Check/></span><p>VIELEN DANK</p><h2>Ihre Angaben sind vorbereitet.</h2><p>Im Live-Betrieb wird die Anfrage sicher an das Unternehmen gesendet.</p><button className="button dark" onClick={()=>{setQuizOpen(false);setFinished(false);setStep(0)}}>Schließen</button></div>}
    </div></div>}
  </>
}

export default App
