import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, CalendarCheck,
  Check, CheckCheck, CircleCheck, Clock3, Headphones, Layers3,
  Mail, Menu, MessageCircle, MessageSquareText, MousePointer2, Play, Plus,
  Send, Settings2, ShieldCheck, Sparkles, Workflow, X, Zap,
} from 'lucide-react';

const services = [
  { icon: MessageSquareText, title: 'AI Lead Response', text: 'Acknowledge and respond to new enquiries while the opportunity is still warm.' },
  { icon: Send, title: 'Automated Follow-Ups', text: 'Keep promising leads engaged with thoughtful, timely follow-up workflows.' },
  { icon: CalendarCheck, title: 'Appointment Scheduling', text: 'Make booking effortless with automated scheduling and helpful reminders.' },
  { icon: Layers3, title: 'CRM Automation', text: 'Keep customer details organized and every lead moving through your pipeline.' },
  { icon: Headphones, title: 'AI Customer Support', text: 'Answer common questions and help customers find the right next step.' },
  { icon: Workflow, title: 'Business Workflow Automation', text: 'Connect the tools you already use and eliminate repetitive admin.' },
];

const faqs = [
  { question: 'What is AI automation?', answer: 'AI automation combines intelligent tools with connected workflows to handle repetitive work—like acknowledging an enquiry, organizing its details, and prompting a timely follow-up. We keep a person in control where judgment matters.' },
  { question: 'Which businesses can benefit from automation?', answer: 'Any service business that handles customer enquiries can benefit. We commonly work with home service companies, real estate teams, consultants, and other small and medium-sized businesses.' },
  { question: 'Do I need technical knowledge?', answer: 'No. We handle the setup and explain your workflows in plain language. Your team gets practical guidance on using the system day to day.' },
  { question: 'How long does implementation take?', answer: 'Timing depends on the number of workflows and the tools involved. After understanding your needs, we will outline a realistic delivery timeline before work begins.' },
  { question: 'Can you integrate with my existing tools?', answer: 'We can often connect popular business tools, depending on their capabilities and your requirements. We will review your current setup together before recommending an approach.' },
  { question: 'Are there ongoing costs?', answer: 'Some third-party platforms charge their own subscription or usage fees. Those costs are separate from our project pricing and will be discussed clearly before implementation.' },
  { question: 'Do you provide support after implementation?', answer: 'Yes. We provide handover documentation and can discuss ongoing support or optimization options based on your needs.' },
];

const demoSteps = [
  { icon: Mail, title: 'New enquiry received', detail: 'Website form · 10:42 AM' },
  { icon: MessageCircle, title: 'Instant acknowledgement sent', detail: 'Personalized response · just now' },
  { icon: Layers3, title: 'Customer details captured', detail: 'Added to your lead pipeline' },
  { icon: BellIcon, title: 'You are in the loop', detail: 'New lead notification delivered' },
  { icon: CalendarCheck, title: 'Follow-up scheduled', detail: 'A helpful check-in for tomorrow' },
];

function BellIcon(props) {
  return <Zap {...props} />;
}

function Brand({ onClick }) {
  return (
    <a className="brand" href="#home" aria-label="Nexora Technologies home" onClick={onClick}>
      <span className="brand-mark"><span /></span>
      <span className="brand-type"><strong>NEXORA</strong><small>TECHNOLOGIES</small></span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' centered' : ''}`}>
      {eyebrow && <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function DashboardMockup() {
  const activity = [
    { icon: Mail, title: 'New lead received', caption: 'Website enquiry · Sarah M.', time: '10:42' },
    { icon: MessageSquareText, title: 'AI response sent', caption: 'Personalized reply delivered', time: '10:42' },
    { icon: Layers3, title: 'Customer captured', caption: 'Added to New enquiries', time: '10:42' },
    { icon: Clock3, title: 'Follow-up scheduled', caption: 'Tomorrow at 9:00 AM', time: '10:42' },
  ];
  return (
    <div className="dashboard-wrap" aria-label="Illustration of an AI automation dashboard">
      <div className="dashboard-glow" />
      <div className="dashboard-window">
        <div className="window-top">
          <div className="window-controls"><i /><i /><i /></div>
          <span className="window-title">nexora <span>/</span> leadflow</span>
          <div className="window-avatar">N</div>
        </div>
        <div className="dashboard-body">
          <aside className="dash-sidebar">
            <div className="dash-logo"><span className="mini-mark">N</span> LeadFlow</div>
            <div className="dash-nav-item selected"><Layers3 size={14} /> Overview</div>
            <div className="dash-nav-item"><Workflow size={14} /> Automations</div>
            <div className="dash-nav-item"><Layers3 size={14} /> Contacts</div>
            <div className="dash-nav-item"><Settings2 size={14} /> Settings</div>
            <div className="dash-sidebar-bottom"><span className="status-pulse" /> All systems operational</div>
          </aside>
          <div className="dash-content">
            <div className="dash-page-top"><div><span className="dash-date">MONDAY, OCTOBER 21</span><h3>Good morning, Alex <span>✦</span></h3></div><button className="dash-filter"><span className="status-pulse" /> Live</button></div>
            <div className="metric-row">
              <div className="metric-card"><span>New leads</span><strong>24</strong><small><span>+12%</span> this week</small><div className="sparkline blue" /></div>
              <div className="metric-card"><span>Response time</span><strong>0:08<em> sec</em></strong><small><span className="neutral">↓ 94%</span> vs. manual</small><div className="sparkline violet" /></div>
              <div className="metric-card"><span>Appointments</span><strong>16</strong><small><span>+8%</span> this week</small><div className="sparkline teal" /></div>
            </div>
            <div className="activity-card">
              <div className="activity-heading"><div><h4>Recent activity</h4><span>Your automations at work</span></div><button aria-label="More activity options"><Plus size={16} /></button></div>
              <div className="activity-list">
                {activity.map(({ icon: Icon, title, caption, time }, index) => (
                  <div className="activity-item" key={title}>
                    <span className={`activity-icon activity-${index}`}><Icon size={14} /></span>
                    <div className="activity-copy"><strong>{title}</strong><span>{caption}</span></div>
                    <time>{time}</time>
                  </div>
                ))}
              </div>
            </div>
            <div className="booked-pill"><span><Check size={13} /></span><div><strong>Appointment booked</strong><small>Sarah M. · Roofing estimate</small></div><span className="booked-check"><CheckCheck size={15} /></span></div>
          </div>
        </div>
      </div>
      <div className="float-note"><span className="float-note-icon"><Sparkles size={15} /></span><span><b>Lead captured</b><small>Workflow completed</small></span><CircleCheck size={17} className="float-check" /></div>
      <div className="dashboard-caption"><span className="caption-dot" /> Your business, moving forward.</div>
    </div>
  );
}

function FormModal({ modal, close }) {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!modal) return undefined;
    const previousFocus = document.activeElement;
    document.body.classList.add('modal-open');
    dialogRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [modal, close]);

  useEffect(() => {
    setSubmitted(false);
    setFormError('');
  }, [modal]);

  if (!modal) return null;
  const isContact = modal.type === 'contact';
  const title = isContact ? 'Tell us what you need.' : 'Let’s find your opportunity.';
  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      setFormError('Please complete all fields and enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
      <section className="form-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex="-1" ref={dialogRef}>
        <button className="modal-close" type="button" onClick={close} aria-label="Close form"><X size={19} /></button>
        {submitted ? (
          <div className="success-panel">
            <div className="success-icon"><Check size={24} /></div>
            <span className="eyebrow"><span className="eyebrow-dot" /> DEMO SUBMISSION</span>
            <h2>Thanks for reaching out.</h2>
            <p>Your form has been completed in this demo. No information has been sent or stored.</p>
            <button type="button" className="button button-primary" onClick={close}>Back to Nexora <ArrowRight size={16} /></button>
          </div>
        ) : (
          <>
            <span className="eyebrow"><span className="eyebrow-dot" /> {isContact ? 'CONTACT OUR TEAM' : 'COMPLIMENTARY CONSULTATION'}</span>
            <h2 id="modal-title">{title}</h2>
            <p className="modal-intro">{isContact ? 'Share a little about your project and we’ll help you find a practical next step.' : 'Tell us a little about your business. We’ll use this demo form to show how a consultation request could feel.'}</p>
            <form onSubmit={handleSubmit} noValidate>
              {modal.plan && <div className="selected-plan"><Check size={14} /> Interested in {modal.plan}</div>}
              <label htmlFor="form-name">Your name</label>
              <input id="form-name" name="name" autoComplete="name" placeholder="Alex Morgan" required />
              <label htmlFor="form-email">Work email</label>
              <input id="form-email" name="email" type="email" autoComplete="email" placeholder="alex@yourcompany.com" required />
              <label htmlFor="form-details">{isContact ? 'How can we help?' : 'What would you like to improve?'}</label>
              <textarea id="form-details" name="details" rows="3" placeholder="Tell us a little about your business and goals..." required />
              {formError && <p className="form-error" role="alert">{formError}</p>}
              <button className="button button-primary form-submit" type="submit">{isContact ? 'Send enquiry' : 'Request my free consultation'} <ArrowRight size={16} /></button>
              <p className="demo-disclaimer"><ShieldCheck size={14} /> Frontend demo only. No data is sent or stored.</p>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [demoRunning, setDemoRunning] = useState(false);
  const [demoProgress, setDemoProgress] = useState(0);
  const demoTimer = useRef(null);

  useEffect(() => () => window.clearInterval(demoTimer.current), []);

  function openModal(type = 'consultation', plan = '') {
    setMenuOpen(false);
    setModal({ type, plan });
  }
  function closeModal() {
    setModal(null);
  }
  function runDemo() {
    window.clearInterval(demoTimer.current);
    setDemoProgress(0);
    setDemoRunning(true);
    let step = 0;
    demoTimer.current = window.setInterval(() => {
      step += 1;
      setDemoProgress(step);
      if (step >= demoSteps.length) {
        window.clearInterval(demoTimer.current);
        setDemoRunning(false);
      }
    }, 850);
  }
  const navLinks = [['Home', '#home'], ['Solutions', '#solutions'], ['How It Works', '#how-it-works'], ['Pricing', '#pricing'], ['About', '#about'], ['Contact', '#contact']];
  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <Brand onClick={handleNavClick} />
          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            {navLinks.map(([label, href]) => <a key={href} href={href} onClick={handleNavClick}>{label}</a>)}
            <button className="button button-primary nav-mobile-cta" onClick={() => openModal()}>Book a Free Consultation <ArrowRight size={15} /></button>
          </nav>
          <button className="button button-primary nav-cta" onClick={() => openModal()}>Book a Free Consultation <ArrowRight size={15} /></button>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <span className="hero-badge"><span className="badge-spark"><Sparkles size={13} /></span> PRACTICAL AI. REAL WORKFLOWS.</span>
            <h1>Stop losing leads.<br /><span>Let AI handle</span><br />the follow-up.</h1>
            <p className="hero-description">We build intelligent automation systems that help service businesses respond faster, capture more opportunities, and spend less time on repetitive tasks.</p>
            <div className="hero-actions">
              <button className="button button-primary button-large" onClick={() => openModal()}>Get Your Free Automation Audit <ArrowRight size={17} /></button>
              <a className="button button-quiet button-large" href="#how-it-works"><span className="play-ring"><Play size={11} fill="currentColor" /></span> See How It Works</a>
            </div>
            <div className="hero-trust"><span className="trust-line" /><span>Built for ambitious small businesses ready to work smarter.</span></div>
          </div>
          <DashboardMockup />
          <a href="#problem" className="scroll-cue" aria-label="Scroll to learn more"><ArrowDown size={16} /></a>
        </section>

        <section className="problem-section section-pad" id="problem">
          <div className="section-shell">
            <div className="problem-header">
              <SectionHeading eyebrow="THE COST OF BUSINESS AS USUAL" title={<>Your business shouldn’t lose customers<br className="desktop-break" /> because you’re busy.</>} text="Great service starts with a timely response. But when the day gets full, small gaps can turn into missed opportunities." />
              <div className="problem-aside"><span className="aside-icon"><MousePointer2 size={17} /></span><p>Sound familiar? <strong>You’re not alone.</strong><br />And it doesn’t have to stay this way.</p></div>
            </div>
            <div className="problem-grid">
              {[
                ['01', 'Missed enquiries', 'Potential customers reach out, but the team is tied up and no one gets back to them.'],
                ['02', 'Slow follow-ups', 'A promising lead loses interest while your reply waits in the inbox.'],
                ['03', 'Manual administration', 'Good people spend their time on repetitive updates instead of meaningful work.'],
                ['04', 'Disorganized leads', 'Customer details and conversations slip between email, calls, and messages.'],
              ].map(([number, title, text]) => <article className="problem-card" key={number}><span className="problem-number">{number}</span><div className="problem-card-icon"><ArrowDownRight size={16} /></div><h3>{title}</h3><p>{text}</p></article>)}
            </div>
            <div className="problem-bottom"><span className="bottom-rule" /><p>Automation gives every enquiry a clear next step.</p><span className="bottom-rule" /></div>
          </div>
        </section>

        <section className="solutions-section section-pad" id="solutions">
          <div className="section-shell">
            <SectionHeading eyebrow="WHAT WE BUILD" title="Automation that works while you work." text="Thoughtful systems for the everyday work that keeps your business moving." />
            <div className="solutions-grid">
              {services.map(({ icon: Icon, title, text }, index) => <article className="solution-card" key={title}><div className={`solution-icon icon-tone-${index}`}><Icon size={19} strokeWidth={1.7} /></div><h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`Ask us about ${title}`}><ArrowUpRight size={17} /></a></article>)}
            </div>
          </div>
        </section>

        <section className="how-section section-pad" id="how-it-works">
          <div className="section-shell">
            <SectionHeading eyebrow="A CLEAR PATH FORWARD" title="From manual work to intelligent automation in three steps." text="A straightforward, collaborative process—built around how your business already works." centered />
            <div className="steps-grid">
              {[
                { n: '01', icon: MousePointer2, title: 'Discover', text: 'We learn about your business, challenges, and the workflows you already rely on.' },
                { n: '02', icon: Workflow, title: 'Build', text: 'We design and configure a practical automation system around your needs.' },
                { n: '03', icon: Zap, title: 'Launch & optimize', text: 'We test, deploy, and help you improve your workflows as your needs evolve.' },
              ].map(({ n, icon: Icon, title, text }, i) => <article className="step-card" key={n}><div className="step-top"><span className="step-number">{n}</span><span className="step-icon"><Icon size={19} /></span></div><h3>{title}</h3><p>{text}</p>{i < 2 && <span className="step-connector"><ArrowRight size={16} /></span>}</article>)}
            </div>
          </div>
        </section>

        <section className="demo-section section-pad">
          <div className="section-shell demo-layout">
            <div className="demo-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> A QUICK LOOK UNDER THE HOOD</span>
              <h2>See what automation could look like for your business.</h2>
              <p>One enquiry comes in. A series of thoughtful, behind-the-scenes steps makes sure it gets the attention it deserves.</p>
              <button className="button button-primary button-large run-demo" onClick={runDemo} disabled={demoRunning}>{demoRunning ? <><span className="button-spinner" /> Running your demo…</> : <><Play size={15} fill="currentColor" /> Run Demo</>}</button>
              <p className="demo-note"><ShieldCheck size={14} /> A frontend-only preview. No services are connected.</p>
            </div>
            <div className="demo-flow" aria-label={`Automation demonstration. ${demoProgress} of ${demoSteps.length} steps complete.`}>
              <div className="flow-header"><div><span className="live-tag"><span className="status-pulse" /> LIVE PREVIEW</span><h3>New customer enquiry</h3></div><span className="flow-menu">•••</span></div>
              <div className="flow-customer"><span className="customer-avatar">SM</span><div><strong>Sarah Mitchell</strong><span>“I’m looking for a quote for a roof repair...”</span></div><span className="new-tag">NEW LEAD</span></div>
              <div className="flow-track">
                {demoSteps.map(({ icon: Icon, title, detail }, index) => {
                  const done = index < demoProgress;
                  const active = index === demoProgress && demoRunning;
                  return <div className={`flow-step${done ? ' is-complete' : ''}${active ? ' is-active' : ''}`} key={title}><div className="flow-step-rail"><span className="flow-step-icon"><Icon size={15} /></span>{index < demoSteps.length - 1 && <span className="flow-line" />}</div><div className="flow-step-copy"><strong>{title}</strong><span>{detail}</span></div>{done && <Check size={15} className="flow-done" />}{active && <span className="flow-working">WORKING</span>}</div>;
                })}
              </div>
              <div className="flow-footer"><span><span className="status-pulse" /> {demoProgress === demoSteps.length ? 'Workflow complete' : demoRunning ? 'Automation in progress' : 'Ready when you are'}</span><span>DEMO ENVIRONMENT</span></div>
            </div>
          </div>
        </section>

        <section className="pricing-section section-pad" id="pricing">
          <div className="section-shell">
            <SectionHeading eyebrow="INVEST IN A BETTER WORKDAY" title="Simple pricing. Practical solutions." text="A clear starting point for your next step. Final pricing depends on scope and project requirements." />
            <div className="pricing-grid">
              {[
                { name: 'Starter', price: '$149', description: 'A smart first step for one recurring task.', features: ['One automation workflow', 'Lead capture setup', 'Automated email response', 'Basic CRM integration', 'Testing and deployment', 'Basic documentation'], cta: 'Get Started' },
                { name: 'Growth', price: '$299', description: 'More ways to keep your leads moving.', features: ['Up to three automation workflows', 'AI-powered lead response', 'Automated follow-ups', 'CRM integration', 'Appointment workflow', 'Testing and deployment'], cta: 'Choose Growth', popular: true },
                { name: 'Custom', price: 'From $499', description: 'A tailored system for more complex needs.', features: ['Multiple automation workflows', 'Advanced AI integrations', 'Custom business processes', 'Third-party integrations', 'Ongoing optimization options'], cta: 'Request a Quote' },
              ].map(({ name, price, description, features, cta, popular }) => <article className={`price-card${popular ? ' price-featured' : ''}`} key={name}>
                {popular && <span className="popular-tag"><Sparkles size={12} /> MOST POPULAR</span>}
                <span className="plan-name">{name}</span><h3>{price}<small>{name === 'Custom' ? '' : ' / workflow'}</small></h3><p className="plan-description">{description}</p>
                <button className={`button ${popular ? 'button-primary' : 'button-outline'} price-button`} onClick={() => openModal('consultation', name)}>{cta} <ArrowRight size={15} /></button>
                <div className="plan-divider" /><span className="includes-label">WHAT’S INCLUDED</span>
                <ul>{features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
              </article>)}
            </div>
            <p className="pricing-disclaimer"><ShieldCheck size={15} /> Final pricing depends on project scope. Third-party software, subscription, and usage costs are separate.</p>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="section-shell about-layout">
            <div className="about-copy">
              <SectionHeading eyebrow="WHY NEXORA" title="Technology should make business easier." text="Automation should feel like a capable teammate—not one more complicated system to manage." />
              <button className="text-link" onClick={() => openModal()}>Let’s talk about your workflow <ArrowRight size={16} /></button>
            </div>
            <div className="about-values">
              {[
                ['01', 'Designed around your business', 'Your process comes first. The tools should fit the way your team works.'],
                ['02', 'Practical, not overcomplicated', 'We focus on useful workflows—not technology for technology’s sake.'],
                ['03', 'Transparent from the start', 'Clear scope, straightforward pricing, and no big promises about outcomes.'],
                ['04', 'Human support, built to grow', 'Work with a real team and systems that can evolve alongside your business.'],
              ].map(([n, title, text]) => <div className="value-row" key={n}><span className="value-n">{n}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={16} /></div>)}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="section-shell faq-layout">
            <div className="faq-intro"><SectionHeading eyebrow="GOOD QUESTIONS" title="A few things you might be wondering." text="It’s smart to understand what you’re getting into. Here are a few useful starting points." /><a className="text-link" href="#contact">Have a different question? <ArrowRight size={15} /></a></div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, index) => <details className="faq-item" key={question} open={index === 0}><summary>{question}<span className="faq-toggle"><Plus size={16} /></span></summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="final-cta section-pad" id="contact">
          <div className="section-shell cta-inner">
            <div className="cta-orb orb-one" /><div className="cta-orb orb-two" />
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT STEP STARTS HERE</span>
            <h2>Ready to stop doing<br />everything manually?</h2>
            <p>Let’s identify where automation can save your business time and help you capture more opportunities.</p>
            <div className="cta-actions"><button className="button button-primary button-large" onClick={() => openModal()}>Book Your Free Consultation <ArrowRight size={16} /></button><button className="button button-quiet button-large" onClick={() => openModal('contact')}>Contact Our Team <MessageCircle size={16} /></button></div>
            <span className="cta-footnote"><Check size={13} /> A no-pressure conversation. No commitment required.</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell">
          <div className="footer-main">
            <div className="footer-brand-col"><Brand /><p>Practical AI automation for service businesses ready to work smarter.</p><span className="footer-region"><span className="status-pulse" /> Supporting ambitious teams worldwide</span></div>
            <div className="footer-col"><h3>Explore</h3><a href="#home">Home</a><a href="#solutions">Solutions</a><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a><a href="#about">About Nexora</a></div>
            <div className="footer-col"><h3>Solutions</h3><a href="#solutions">AI lead response</a><a href="#solutions">Automated follow-ups</a><a href="#solutions">Appointment workflows</a><a href="#solutions">CRM automation</a><a href="#solutions">Business workflows</a></div>
            <div className="footer-col footer-contact"><h3>Let’s connect</h3><p>Have a question or a workflow in mind? We’d be glad to hear about it.</p><button className="footer-contact-link" onClick={() => openModal('contact')}>Start a conversation <ArrowUpRight size={14} /></button><a href="#contact" className="social-link" aria-label="LinkedIn contact placeholder"><span>in</span> Find us on LinkedIn <ArrowUpRight size={13} /></a></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Nexora Technologies. All rights reserved.</span><span className="footer-bottom-note"><span className="footer-spark">✳</span> Thoughtful automation. Human-led.</span><a href="#home">Back to top <ArrowDown size={13} className="back-top-icon" /></a></div>
        </div>
      </footer>
      <FormModal key={modal ? `${modal.type}-${modal.plan}` : 'closed'} modal={modal} close={closeModal} />
    </>
  );
}

export default App;
