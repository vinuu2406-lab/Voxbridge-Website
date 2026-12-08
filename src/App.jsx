import React, { useState } from "react";
import { supabase } from './supabase';
import {
  ArrowRight, AudioLines, BrainCircuit, Camera, Check, ChevronDown,
  Cpu, Hand, HeartHandshake, Menu, Mic2, MoveUpRight, ShieldCheck,
  Sparkles, Volume2, X, Zap
}
from "lucide-react";

const nav = [
  ["Technology", "#technology"],
  ["How it works", "#how-it-works"],
  ["Our impact", "#impact"],
  ["About", "#about"]
];

const phrases = [
  { gesture: "Open palm", phrase: "I need help", detail: "A simple request for assistance." },
  { gesture: "Thumbs up", phrase: "I am okay", detail: "A quick way to share reassurance." },
  { gesture: "Two raised fingers", phrase: "I need water", detail: "An everyday need expressed clearly." }
];

function Brand() {
  return <a className="brand" href="#home" aria-label="VoxBridge home">
    <span className="brand-mark"><AudioLines size={21}/></span>
    <span>voxbridge<span className="brand-dot">.</span></span>
  </a>;
}

function SectionLabel({ children }) {
  return <div className="eyebrow"><span className="eyebrow-line"/>{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const [spoken, setSpoken] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  function speakPhrase() {
    const text = phrases[selected].phrase;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
      setSpoken(true);
    } else {
      setSpoken(false);
      alert("Speech output is not supported in this browser.");
    }
  }

  return <div id="home">
    <header className="site-header">
      <div className="container nav-wrap">
        <Brand />
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s connect <ArrowRight size={15}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </div>
    </header>

    <main>
      <section className="hero section-pad">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="status-pill"><span className="status-dot"/> ASSISTIVE TECHNOLOGY, REIMAGINED</div>
            <h1>Your gestures.<br/><span>Their understanding.</span></h1>
            <p className="hero-lead">Making everyday communication more accessible through AI-assisted hand-gesture recognition and voice technology.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#how-it-works">Explore the technology <ArrowRight size={17}/></a>
              <a className="text-link" href="#demo">Try the voice demo <MoveUpRight size={16}/></a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon"><HeartHandshake size={18}/></div>
              <p><strong>Designed around people</strong><br/><span>Built with accessibility and independence in mind.</span></p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
            <div className="visual-card">
              <div className="visual-card-top"><span className="live-indicator"/> VOXBRIDGE INTERFACE <span className="tiny-chip">CONCEPT</span></div>
              <div className="hand-stage">
                <div className="scan-ring ring-1"/><div className="scan-ring ring-2"/>
                <div className="hand-symbol"><Hand size={116} strokeWidth={1.15}/></div>
                <div className="landmark l1"/><div className="landmark l2"/><div className="landmark l3"/><div className="landmark l4"/>
                <div className="scan-label">HAND LANDMARKS <span>21 POINTS</span></div>
              </div>
              <div className="recognition-row">
                <div><span className="muted-label">GESTURE RECOGNIZED</span><strong>Open palm</strong></div>
                <div className="confidence"><span>MODEL OUTPUT</span><strong>“I need help”</strong></div>
              </div>
              <div className="wave-box"><AudioLines size={19}/><div className="wave-bars">{Array.from({length:26},(_,i)=><i key={i} style={{"--h":`${12+(i*17)%25}px`}}/>)}</div><span>VOICE</span></div>
            </div>
            <div className="float-note note-top"><span className="note-icon"><BrainCircuit size={17}/></span><span><b>AI-assisted</b><small>Gesture recognition</small></span></div>
            <div className="float-note note-bottom"><span className="note-icon note-aqua"><Volume2 size={17}/></span><span><b>Voice output</b><small>Text-to-speech</small></span></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>BUILT FOR MORE ACCESSIBLE EVERYDAY CONVERSATIONS</span><div className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></div></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="container intro-grid">
          <div><SectionLabel>THE COMMUNICATION GAP</SectionLabel><h2>Every person deserves<br/>to be <span>heard.</span></h2></div>
          <div className="intro-text"><p>For people with speech impairments, everyday conversations can become difficult when others do not understand their gestures or communication methods.</p><p>VoxBridge is being developed to help bridge that gap: turning a supported set of hand gestures into spoken phrases, so simple needs can be shared more easily.</p><a className="under-link" href="#impact">Why accessibility matters <ArrowRight size={16}/></a></div>
        </div>
      </section>

      <section className="technology section-pad" id="technology">
        <div className="container">
          <div className="section-heading"><div><SectionLabel>THE TECHNOLOGY</SectionLabel><h2>Intelligence that works<br/><span>closer to the user.</span></h2></div><p>Our prototype combines computer vision, sequential gesture classification and speech output in a compact edge-computing architecture.</p></div>
          <div className="tech-grid">
            <article className="tech-card"><div className="tech-icon"><Camera/></div><span className="card-index">01 / INPUT</span><h3>Camera capture</h3><p>A camera captures hand movements and supplies visual input to the recognition pipeline.</p><span className="tech-tag">RASPBERRY PI CAMERA</span></article>
            <article className="tech-card"><div className="tech-icon"><Hand/></div><span className="card-index">02 / VISION</span><h3>Landmark extraction</h3><p>MediaPipe identifies hand landmarks and converts them into structured coordinate data.</p><span className="tech-tag">MEDIAPIPE</span></article>
            <article className="tech-card"><div className="tech-icon"><BrainCircuit/></div><span className="card-index">03 / AI MODEL</span><h3>Gesture recognition</h3><p>An MP-GRU-based model processes landmark sequences to classify supported gestures.</p><span className="tech-tag">MP-GRU MODEL</span></article>
            <article className="tech-card"><div className="tech-icon"><Volume2/></div><span className="card-index">04 / OUTPUT</span><h3>Voice generation</h3><p>A recognized gesture maps to a predefined phrase that can be spoken through a speaker.</p><span className="tech-tag">TEXT-TO-SPEECH</span></article>
          </div>
          <div className="architecture"><div className="architecture-label"><Cpu size={17}/> EDGE-FIRST ARCHITECTURE</div><div className="architecture-flow"><span>Camera</span><ArrowRight/><span>Landmarks</span><ArrowRight/><span>MP-GRU</span><ArrowRight/><span>Phrase</span><ArrowRight/><span className="flow-final">Voice output</span></div><p>Designed for local processing on a Raspberry Pi; actual performance depends on the integrated hardware and model.</p></div>
        </div>
      </section>

      <section className="demo-section section-pad" id="demo">
        <div className="container demo-grid">
          <div className="demo-copy"><SectionLabel>INTERACTIVE PREVIEW</SectionLabel><h2>See how a gesture<br/><span>can become a voice.</span></h2><p>Choose one of the sample phrases below and play the browser’s text-to-speech preview. This is a website demonstration, not a live connection to the Raspberry Pi camera or trained VoxBridge model.</p><div className="demo-note"><ShieldCheck size={18}/> Demo phrases are illustrative and do not represent validated model predictions.</div></div>
          <div className="demo-panel">
            <div className="demo-panel-head"><span><span className="status-dot"/> VOICE PREVIEW</span><span className="demo-version">WEB DEMO / 01</span></div>
            <div className="demo-selection">
              <label>SELECT A SAMPLE GESTURE</label>
              <div className="phrase-options">{phrases.map((p,i)=><button key={p.gesture} className={selected===i?"phrase-option active":"phrase-option"} onClick={()=>{setSelected(i);setSpoken(false);}}><span className="phrase-number">0{i+1}</span><span><b>{p.gesture}</b><small>{p.detail}</small></span>{selected===i&&<Check size={17}/>}</button>)}</div>
            </div>
            <div className="output-box"><span className="muted-label">SPOKEN PHRASE</span><div className="output-phrase">“{phrases[selected].phrase}”</div><div className="output-wave"><AudioLines size={18}/><div className="wave-bars">{Array.from({length:32},(_,i)=><i key={i} style={{"--h":`${8+(i*13)%28}px`}}/>)}</div></div></div>
            <button className="button button-primary speak-button" onClick={speakPhrase}><Volume2 size={18}/> Play voice preview <ArrowRight size={16}/></button>
            {spoken&&<p className="spoken-status" role="status">Voice preview requested in your browser.</p>}
          </div>
        </div>
      </section>

      <section className="steps-section section-pad" id="how-it-works">
        <div className="container">
          <div className="center-heading"><SectionLabel>HOW IT WORKS</SectionLabel><h2>From hand movement<br/>to <span>spoken message.</span></h2><p>A simple view of the intended prototype workflow.</p></div>
          <div className="steps-grid">
            {[
              ["01","Capture","The camera observes a supported hand gesture.",Camera],
              ["02","Understand","Landmarks are extracted and analyzed as a sequence.",BrainCircuit],
              ["03","Translate","The predicted gesture is mapped to a predefined phrase.",Sparkles],
              ["04","Speak","Text-to-speech generates audio through the speaker.",Mic2]
            ].map(([n,t,d,Icon])=><div className="step-card" key={n}><div className="step-top"><span>{n}</span><Icon size={23}/></div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="impact-section section-pad" id="impact">
        <div className="container impact-grid">
          <div><SectionLabel>OUR PURPOSE</SectionLabel><h2>Technology with<br/><span>human meaning.</span></h2><p>VoxBridge is being developed with the goal of making supported everyday communication more accessible and convenient.</p><a className="button button-light" href="#contact">Explore collaboration <ArrowRight size={17}/></a></div>
          <div className="impact-points">
            <div><span className="impact-icon"><HeartHandshake/></span><div><h3>Everyday independence</h3><p>Support users in expressing selected needs without typing each phrase.</p></div></div>
            <div><span className="impact-icon"><ShieldCheck/></span><div><h3>Designed with care</h3><p>Encourage responsible development, user feedback and accessibility testing.</p></div></div>
            <div><span className="impact-icon"><Zap/></span><div><h3>Portable potential</h3><p>Explore a compact, edge-based design that can evolve with user needs.</p></div></div>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="container contact-grid">
          <div><SectionLabel>LET’S CONNECT</SectionLabel><h2>Help us build a more<br/><span>connected world.</span></h2><p>Interested in accessibility, assistive technology, research or collaboration? We’d be glad to hear from you.</p><div className="contact-caption"><span className="contact-caption-icon"><AudioLines/></span><span><b>VoxBridge</b><small>Bridging communication through technology.</small></span></div></div>
          <form
  className="contact-form"
  onSubmit={async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const { error } = await supabase
      .from('voxbridge_enquiries')
      .insert([
        {
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message')
        }
      ]);

    if (error) {
      alert('Unable to submit your enquiry. Please try again.');
      console.error(error);
      return;
    }

    setContactSent(true);
    form.reset();
  }}
>
  <h3>Send an enquiry</h3>
  <p className="form-intro">
    Send us your questions or collaboration requests.
  </p>

  <label>
    Your name
    <input name="name" required placeholder="Enter your name" />
  </label>

  <label>
    Email address
    <input
      name="email"
      type="email"
      required
      placeholder="you@example.com"
    />
  </label>

  <label>
    How would you like to connect?
    <select name="subject" defaultValue="">
      <option value="" disabled>Select an enquiry type</option>
      <option>Partnership</option>
      <option>Research collaboration</option>
      <option>Product information</option>
      <option>Other</option>
    </select>
  </label>

  <label>
    Message
    <textarea
      name="message"
      required
      rows="3"
      placeholder="Tell us about your enquiry..."
    />
  </label>

  <button
    className="button button-primary form-submit"
    type="submit"
  >
    Submit enquiry <ArrowRight size={17} />
  </button>

  {contactSent && (
    <p className="spoken-status" role="status">
      Thank you! Your enquiry has been submitted successfully.
    </p>
  )}
  </form>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="container footer-top"><Brand/><p>Making communication more accessible, one gesture at a time.</p><a href="#home">Back to top ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} VoxBridge. All rights reserved.</span><span>Assistive technology in development · Not a medical device</span></div></footer>
  </div>;
}

export default App;
