const features = [
  {
    number: "01",
    title: "Answer the usual questions",
    text: "Give customers clear answers about your opening hours, services, products and other details you approve.",
  },
  {
    number: "02",
    title: "Keep a human in control",
    text: "When a question is unclear or needs a personal decision, the assistant can hand it back to you.",
  },
  {
    number: "03",
    title: "Know what happened",
    text: "Review enquiries and see where customers need help, instead of guessing what your WhatsApp is receiving.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#" aria-label="WhatsApp AI Zimbabwe home">
          <span className="brand-mark">wa</span>
          <span>WhatsApp AI <b>Zimbabwe</b></span>
        </a>
        <a className="nav-link" href="#how-it-works">How it works</a>
      </nav>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> BUILT FOR ZIMBABWEAN SMALL BUSINESSES</div>
          <h1>Every customer deserves a <em>quick reply.</em></h1>
          <p className="hero-text">
            A helpful AI assistant for your business WhatsApp. Answer common
            questions, capture enquiries and bring you in when a real person is needed.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#pilot">Request a pilot demo <span>↗</span></a>
            <a className="text-link" href="#how-it-works">See how it works</a>
          </div>
          <p className="microcopy">Designed for local shops, salons, restaurants and service businesses.</p>
        </div>

        <div className="chat-wrap" aria-label="Illustrative sample conversation">
          <div className="chat-card">
            <div className="chat-top">
              <div className="avatar">M</div>
              <div><strong>Sample business</strong><small>Illustrative demo · not a live account</small></div>
              <span className="online-dot" />
            </div>
            <div className="chat-body">
              <div className="day-pill">TODAY</div>
              <div className="bubble customer">Hi, are you open today?</div>
              <div className="bubble assistant">
                Hello! 👋 Yes, we're open today. What would you like help with?
                <small>AI assistant · sample reply</small>
              </div>
              <div className="bubble customer">Can I speak to someone about an order?</div>
              <div className="bubble assistant">
                Of course. I'll pass your message to a team member so they can help.
                <small>Human handoff · sample reply</small>
              </div>
            </div>
            <div className="chat-foot"><span>Replies based on business-approved information</span><span className="lock">●</span></div>
          </div>
          <div className="floating-note"><span>✦</span> Helpful replies, human when it matters</div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="shell trust-inner">
          <span>MADE FOR THE WAY LOCAL BUSINESSES WORK</span>
          <div><b>Shops</b><i /> <b>Salons</b><i /> <b>Food businesses</b><i /> <b>Service providers</b></div>
        </div>
      </section>

      <section className="section shell" id="how-it-works">
        <div className="section-heading">
          <div className="eyebrow">SIMPLE BY DESIGN</div>
          <h2>More time for the work that matters.</h2>
          <p>You stay in charge. The assistant handles only the routine questions you teach it.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pilot-section" id="pilot">
        <div className="shell pilot-inner">
          <div>
            <div className="eyebrow light">EARLY ACCESS</div>
            <h2>Help shape a smarter way to serve customers.</h2>
            <p>We're preparing a small pilot with Zimbabwean businesses. Tell us what your customers ask most often and we'll show you a sample workflow.</p>
          </div>
          <div className="pilot-card">
            <span className="pilot-label">FOUNDING PILOT</span>
            <strong>5 businesses</strong>
            <p>We're inviting a small group to test the idea before wider release.</p>
            <a className="button button-light" href="https://www.tiktok.com/" target="_blank" rel="noreferrer">Find us on TikTok <span>↗</span></a>
            <small>Demo and availability are subject to confirmation. No live WhatsApp service is being offered yet.</small>
          </div>
        </div>
      </section>

      <footer className="shell footer">
        <a className="brand" href="#"><span className="brand-mark">wa</span><span>WhatsApp AI <b>Zimbabwe</b></span></a>
        <span>© {new Date().getFullYear()} · Built for local businesses.</span>
      </footer>
    </main>
  );
}
