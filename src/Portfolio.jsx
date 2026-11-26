import { useState, useEffect, useRef } from "react";

/* ───────── EDIT THESE ───────── */
const ME = {
  name: "Praveen Kumar",
  role: "Freelance full stack developer · React + Python",
  email: "sonupspraveen@gmail.com",
  github: "https://github.com/your-handle",
  linkedin: "https://linkedin.com/in/your-handle",
  years: 3,
};

const INDUSTRIES = [
  { name: "Automotive", a: "#E5332A", head: "Find the car that fits your life", cta: "Book a test drive", needs: ["Live inventory", "Finance calculator", "Service booking"] },
  { name: "Medical", a: "#0E9F8E", head: "Care you can book in a minute", cta: "Book appointment", needs: ["Doctor profiles", "Patient portal", "Reminders"] },
  { name: "Travel", a: "#F08A24", head: "Your next trip starts here", cta: "Plan my trip", needs: ["Itinerary builder", "Online booking", "Secure payments"] },
  { name: "Education", a: "#2F5BFF", head: "Learning that grows with every child", cta: "Book a visit", needs: ["Admissions", "CMS for staff", "Parent portal"], done: true },
  { name: "Retail", a: "#8B5CF6", head: "Shop the new season", cta: "Shop now", needs: ["Catalogue", "Cart and checkout", "Order dashboard"] },
  { name: "Real estate", a: "#1F7A5A", head: "Homes worth coming back to", cta: "View listings", needs: ["Search and filters", "Map listings", "Enquiry tracking"] },
  { name: "Food", a: "#D6336C", head: "Fresh, fast, at your door", cta: "Order now", needs: ["Menu manager", "Online ordering", "Kitchen dashboard"] },
];

const PROJECTS = [
  {
    name: "Kindle Kids International",
    url: "https://kindlekids.sg/",
    host: "kindlekids.sg",
    tag: "Custom CMS website · Singapore",
    blurb: "A multi-page website for an international organisation in Singapore, built to earn visitors' trust and to be easy for staff to update without a developer. I designed, built and shipped it alone, with a custom CMS behind it.",
    did: ["UI design and React front end", "Python back end and database", "CMS for pages and news"],
    tint: "#FFB627",
  },
  {
    name: "Olympiad International",
    url: "https://olympiad.edu.sg/",
    host: "olympiad.edu.sg",
    tag: "Custom CMS website · Singapore",
    blurb: "A second Singapore client, a second solo build. I fitted the structure, content types and CMS to their own programmes and audience.",
    did: ["Responsive, content-led design", "Admin panel for non-technical staff", "Deployment and ongoing support"],
    tint: "#2F5BFF",
  },
];

const SERVICES = [
  ["Websites with a CMS", "Edit pages, news, menus and listings yourself, no developer needed.", "Clinics, hotels, local businesses"],
  ["Booking and scheduling", "Appointments, test drives, tours and tables, with reminders.", "Clinics, garages, travel"],
  ["Dashboards and admin tools", "Orders, leads and numbers in one clear place.", "Retail, logistics, property"],
  ["Customer portals", "Logins, accounts, documents and history for your customers.", "Healthcare, finance, education"],
  ["Online stores and payments", "Catalogues, carts, checkout and invoices.", "Retail, auto parts, food"],
  ["APIs and integrations", "Connect your site to the tools you already use.", "Any business"],
];

const SKILLS = {
  Frontend: ["React", "JavaScript", "HTML and CSS", "Responsive design", "Animation"],
  Backend: ["Python", "Django / Flask / FastAPI", "REST APIs", "Authentication", "Custom CMS"],
  Databases: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis"],
  Delivery: ["Git", "Deployment", "Performance", "SEO basics", "Handover docs"],
};

const STEPS = [
  ["Understand", "We talk through your industry, your customers and what the site must do. You get a short written plan."],
  ["Design", "Layouts and content structure first, so nothing is guessed during the build."],
  ["Build", "React front end, Python back end, and an editor your team can actually use."],
  ["Hand over", "Launch, a walkthrough, and notes so you are never stuck."],
];

/* ───────── Hero: one site, any industry ───────── */
function IndustryHero() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const ind = INDUSTRIES[i];

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((x) => (x + 1) % INDUSTRIES.length), 3600);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (n) => { setAuto(false); setI(n); };

  return (
    <section className="hero" style={{ "--a": ind.a }}>
      <div className="hero-text">
        <p className="avail"><span className="dot" />Available for freelance projects</p>
        <h1>
          <span className="w w1">Websites and web apps for</span>{" "}
          <span className="w w2 rot"><span key={ind.name} className="rot-in">{ind.name}.</span></span>
        </h1>
        <p className="sub">
          {ME.role}. {ME.years} years of experience. Whatever your industry, I learn how it works, then build the
          interface, the Python back end and the database to match.
        </p>
        <div className="actions">
          <a className="btn primary" href="#work">See live projects</a>
          <a className="btn" href="#contact">Start a project</a>
        </div>
        <div className="picker" role="group" aria-label="Choose an industry">
          {INDUSTRIES.map((x, n) => (
            <button key={x.name} className={n === i ? "on" : ""} aria-pressed={n === i} onClick={() => pick(n)}>{x.name}</button>
          ))}
        </div>
      </div>

      <div className="stage" aria-live="polite">
        <div className="site">
          <div className="bar"><i /><i /><i /><span>{ind.name.toLowerCase().replace(" ", "")}-demo.com</span></div>
          <div className="site-nav"><b className="mark" /><u /><u /><u /></div>
          <div className="site-hero" key={ind.name}>
            <h3>{ind.head}</h3>
            <span className="site-cta">{ind.cta}</span>
            <ul>{ind.needs.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        </div>
        <div className="float dash" key={"d" + ind.name} aria-hidden="true">
          <p>Admin dashboard</p>
          <div className="bars">{[48, 72, 40, 88, 64].map((h, n) => <b key={n} style={{ "--h": h + "%", animationDelay: n * 70 + "ms" }} />)}</div>
        </div>
        <div className="float ok" key={"o" + ind.name} aria-hidden="true">Edited and published</div>
      </div>
    </section>
  );
}

/* ───────── Live website preview ───────── */
function LivePreview({ url, host }) {
  const box = useRef(null);
  const [scale, setScale] = useState(0.3);
  const [loaded, setLoaded] = useState(false);
  const [interact, setInteract] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1280));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="thumb">
      <div className="thumb-bar">
        <i /><i /><i /><span>{host}</span>
        <b className="live"><s />Live</b>
      </div>
      <div className="frame" ref={box} style={{ height: 800 * scale }}>
        {!loaded && <div className="loading">Loading live site…</div>}
        <iframe
          title={`Live preview of ${host}`}
          src={url}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ transform: `scale(${scale})`, pointerEvents: interact ? "auto" : "none" }}
        />
      </div>
      <button className="toggle" onClick={() => setInteract((v) => !v)}>
        {interact ? "Lock preview" : "Scroll and click inside the preview"}
      </button>
    </div>
  );
}

/* ───────── Helpers: scroll reveal, count-up, progress ───────── */
function useInView() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setV(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, v];
}

function R({ as: T = "div", d = 0, className = "", style, children, ...rest }) {
  const [ref, v] = useInView();
  return (
    <T ref={ref} className={`rv ${v ? "in" : ""} ${className}`} style={{ ...style, animationDelay: `${d}ms` }} {...rest}>
      {children}
    </T>
  );
}

function Count({ to, suffix = "" }) {
  const [ref, v] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!v) return;
    let id;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1300, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [v, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Progress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <div className="prog" style={{ transform: `scaleX(${p})` }} />
      <a href="#top" className={"totop" + (p > 0.12 ? " show" : "")} aria-label="Back to top">↑</a>
    </>
  );
}

const TECH = ["React", "Python", "Django", "FastAPI", "Flask", "PostgreSQL", "MySQL", "MongoDB", "Redis", "REST APIs", "Custom CMS", "Git"];

const WHY = [
  ["One person, whole build", "Design, front end, back end, database and deployment all come from me, so nothing gets lost between teams."],
  ["You own your content", "Every site gets a CMS shaped around your team, so updates never wait for a developer."],
  ["Clear communication", "A written plan up front, regular progress updates, and one direct line to the person writing the code."],
  ["Handover, not hand-off", "A walkthrough and notes at launch, plus support after, so you are never left guessing."],
];

const PACKAGES = [
  { name: "Launch site", line: "A fast, professional website that gets your business found.", items: ["Responsive, custom design", "Enquiry and contact forms", "SEO basics and speed tuning", "Deployment and launch"] },
  { name: "Site + CMS", line: "Everything in Launch, plus control over your own content.", items: ["Custom CMS with user roles", "Pages, news, listings or menus", "Staff training and handover notes", "Post-launch support"], pop: true },
  { name: "Custom web app", line: "Software built around how your business actually runs.", items: ["Booking, portals and dashboards", "Payments and invoicing", "APIs and integrations", "Python back end, any database"] },
];

const FAQ = [
  ["Which industries do you work with?", "Any. I have delivered client websites with custom CMS, and the same approach applies to automotive, medical, travel, retail, real estate, food and more. I start by learning how your business works, then design features around your customers."],
  ["Can I edit the website myself?", "Yes. Most projects include a custom CMS, so you or your staff can update pages, news, listings and menus without touching code."],
  ["Do you handle hosting and launch?", "Yes. I deploy the site, connect your domain and make sure everything is tested before it goes live."],
  ["How long does a project take?", "It depends on scope. A simple site is quicker than a booking system or portal. After a short call I give you a clear timeline and a written plan."],
  ["Do you support the site after launch?", "Yes. I offer ongoing support for fixes, updates and new features, and I leave handover notes so your team can manage day to day."],
  ["Can you work with clients outside India?", "Yes. My recent websites are for Singapore clients, delivered fully remotely."],
  ["How much does a website cost?", "It depends on the pages, features and whether you need a CMS or custom functionality. I quote after a short call, with a clear scope so there are no surprises."],
  ["Will my website work on phones?", "Yes. Every site is built mobile-first and tested on phones, tablets and desktops."],
  ["Can you redesign or fix my existing website?", "Yes. I can modernise the look, speed it up, fix problems, or rebuild it in React while keeping your content."],
  ["Will people find my site on Google?", "I build with SEO basics in place: clean structure, fast loading, page titles, descriptions and sharing previews. Ranking also depends on your content and competition over time."],
  ["Can you take online payments or bookings?", "Yes. I build booking systems, online ordering, and payment integrations, depending on what suits your business."],
  ["Who owns the website and the code?", "You own your website and content. I hand over everything you need to manage it, and we agree the details in writing before starting."],
  ["What do I need to get started?", "Just a short description of your business and goals. If you have a logo, photos or an existing site, share those too, and I will guide you on the rest."],
  ["What if I need changes after launch?", "Small fixes and updates are easy to arrange, and larger additions can be scoped as new work. You will always know the cost before I start."],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faqs">
      {FAQ.map(([q, a], i) => (
        <R key={q} d={i * 70} className={"faq" + (open === i ? " open" : "")}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{q}</span><i aria-hidden="true" />
          </button>
          <div className="faq-a"><div><p>{a}</p></div></div>
        </R>
      ))}
    </div>
  );
}

function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", industry: "Education", msg: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nEmail: ${f.email}\nIndustry: ${f.industry}\n\n${f.msg}`;
    window.location.href = `mailto:${ME.email}?subject=${encodeURIComponent("Project enquiry from " + f.name)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="cform" onSubmit={send}>
      <label>Your name<input required value={f.name} onChange={set("name")} placeholder="Jane Tan" /></label>
      <label>Your email<input required type="email" value={f.email} onChange={set("email")} placeholder="jane@company.com" /></label>
      <label>Your industry
        <select value={f.industry} onChange={set("industry")}>
          {INDUSTRIES.map((x) => <option key={x.name}>{x.name}</option>)}
          <option>Other</option>
        </select>
      </label>
      <label>What do you need?<textarea required rows={4} value={f.msg} onChange={set("msg")} placeholder="A booking website, a dashboard, a new look…" /></label>
      <button className="btn primary" type="submit">Send enquiry</button>
      <small>This opens your email app with the message ready to send.</small>
    </form>
  );
}

/* ───────── Page ───────── */
export default function Portfolio() {
  const [group, setGroup] = useState("Frontend");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.title = `${ME.name} · Freelance full stack developer`;
  }, []);

  const go = () => setMenu(false);

  return (
    <div className="pf">
      <style>{css}</style>
      <Progress />

      <header className="nav">
        <a href="#top" className="logo">{ME.name}</a>
        <button className={"burger" + (menu ? " x" : "")} aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /><i /></button>
        <nav className={menu ? "open" : ""} onClick={go}>
          <a href="#industries">Industries</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#faq">FAQ</a>
          <a href="#contact" className="pill">Hire me</a>
        </nav>
      </header>

      <main id="top">
        <IndustryHero />

        <div className="mq" aria-hidden="true">
          <div className="mq-t">
            {[0, 1].map((k) => (
              <span key={k}>{[...TECH, ...INDUSTRIES.map((x) => x.name)].map((t) => <b key={t + k}>{t}</b>)}</span>
            ))}
          </div>
        </div>

        <section className="facts" aria-label="At a glance">
          <div><b><Count to={7} suffix="+" /></b><span>industries I can build for</span></div>
          <div><b><Count to={2} /></b><span>live client websites built solo</span></div>
          <div><b><Count to={ME.years} /> years</b><span>freelance full stack work</span></div>
          <div><b>CMS</b><span>editors your team can use</span></div>
        </section>

        <section id="work" className="sec">
          <R as="h2">Live work, built end to end</R>
          <R as="p" className="lead">Both sites were designed, built and launched by me alone. These are the real, running websites.</R>
          <div className="projects">
            {PROJECTS.map((p, i) => (
              <R as="article" d={i * 140} className="proj" key={p.url} style={{ "--tint": p.tint }}>
                <LivePreview url={p.url} host={p.host} />
                <p className="tag">{p.tag}</p>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul>
                <div className="stack">{["React", "Python", "SQL database", "Custom CMS"].map((s) => <span key={s}>{s}</span>)}</div>
                <p className="role"><b>My role:</b> design, front end, back end, CMS and deployment, solo.</p>
                <a className="visit" href={p.url} target="_blank" rel="noreferrer">Visit {p.host}</a>
              </R>
            ))}
          </div>
        </section>

        <section id="industries" className="sec tint">
          <R as="h2">Built around how your industry works</R>
          <R as="p" className="lead">The tools differ for a clinic and a car dealer. I start from your customers and design the features around them.</R>
          <div className="inds">
            {INDUSTRIES.map((x, i) => (
              <R as="article" d={i * 70} key={x.name} className="ind" style={{ "--a": x.a }}>
                <span className={"badge" + (x.done ? " done" : "")}>{x.done ? "Delivered" : "Ready to build"}</span>
                <h3>{x.name}</h3>
                <ul>{x.needs.map((n) => <li key={n}>{n}</li>)}</ul>
              </R>
            ))}
            <R as="article" d={560} className="ind more">
              <h3>Your industry</h3>
              <p>Not listed? Tell me how your business runs and I will map it.</p>
              <a href="#contact" className="visit">Start the conversation</a>
            </R>
          </div>
        </section>

        <section id="about" className="sec about">
          <R className="about-l">
            <h2>A developer who owns the whole build</h2>
            <p>
              I am {ME.name}, a freelance full stack developer. Over {ME.years} years I have built and shipped websites and
              web apps from interface to database. My latest work is two client websites in Singapore,
              each designed, coded, deployed and handed over with a custom CMS, by me alone.
            </p>
            <p>
              That experience carries to any industry: every business has customers to reach, content to manage and
              processes to simplify. I learn yours first, then build.
            </p>
          </R>
          <div className="why">
            {WHY.map(([t, d], i) => (
              <R key={t} d={i * 100} className="why-i">
                <span>{i + 1}</span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </R>
            ))}
          </div>
        </section>

        <section id="services" className="sec tint">
          <R as="h2">What I can build for you</R>
          <div className="svc">
            {SERVICES.map(([t, d, e], i) => (
              <R as="article" d={i * 80} key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
                <small>{e}</small>
              </R>
            ))}
          </div>
        </section>

        <section id="packages" className="sec">
          <R as="h2">Ways we can work together</R>
          <R as="p" className="lead">Every project is quoted after a short call, so you pay for what you actually need.</R>
          <div className="pk">
            {PACKAGES.map((p, i) => (
              <R as="article" d={i * 120} key={p.name} className={"pk-c" + (p.pop ? " pop" : "")}>
                {p.pop && <span className="pop-t">Most popular</span>}
                <h3>{p.name}</h3>
                <p>{p.line}</p>
                <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
                <a href="#contact" className="btn">Get a quote</a>
              </R>
            ))}
          </div>
        </section>

        <section className="sec tint">
          <R as="h2">Tools I use</R>
          <div className="tabs" role="tablist">
            {Object.keys(SKILLS).map((g) => (
              <button key={g} role="tab" aria-selected={group === g} className={group === g ? "on" : ""} onClick={() => setGroup(g)}>{g}</button>
            ))}
          </div>
          <ul className="chips" key={group}>
            {SKILLS[group].map((s, n) => <li key={s} style={{ animationDelay: `${n * 60}ms` }}>{s}</li>)}
          </ul>
        </section>

        <section id="process" className="sec">
          <R as="h2">How a project runs</R>
          <ol className="steps">
            {STEPS.map(([t, d], n) => (
              <R as="li" d={n * 130} key={t}><span className="n">{n + 1}</span><h3>{t}</h3><p>{d}</p></R>
            ))}
          </ol>
        </section>

        <section id="faq" className="sec tint">
          <R as="h2">Questions, answered</R>
          <Faq />
        </section>

        <section id="contact" className="sec contact">
          <div className="contact-in">
            <R className="contact-l">
              <h2>Tell me about your business</h2>
              <p className="lead">Share what you do and what you need. I reply within one working day.</p>
              <a className="mail" href={`mailto:${ME.email}`}>{ME.email}</a>
              <p className="links">
                <a href={ME.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </p>
            </R>
            <R d={150}><ContactForm /></R>
          </div>
        </section>
      </main>

      <footer>
        <div className="foot">
          <div><b>{ME.name}</b><span>{ME.role}</span></div>
          <nav><a href="#work">Work</a><a href="#services">Services</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
        </div>
        <p>© {new Date().getFullYear()} {ME.name}. Built with React.</p>
      </footer>
    </div>
  );
}

/* ───────── Styles ───────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;700&display=swap');
@property --a{syntax:'<color>';inherits:true;initial-value:#2F5BFF}
.pf{--bg:#EEF2F7;--ink:#14213D;--mute:#56627A;--line:#D3DAE6;--card:#fff;--gold:#FFB627;
  font-family:'DM Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.6;min-height:100vh;scroll-behavior:smooth}
.pf *{box-sizing:border-box}
.pf a{color:inherit;text-decoration:none}
.pf h1,.pf h2,.pf h3{font-family:'Bricolage Grotesque',sans-serif;line-height:1.08;margin:0;letter-spacing:-.02em}
.pf :focus-visible{outline:3px solid #2F5BFF;outline-offset:3px;border-radius:6px}

.nav{position:sticky;top:0;z-index:10;display:flex;justify-content:space-between;align-items:center;padding:14px clamp(18px,5vw,64px);background:rgba(238,242,247,.85);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.logo{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:1.15rem}
.nav nav{display:flex;gap:22px;align-items:center;font-weight:500;font-size:.95rem}
.nav nav a:not(.pill):hover{color:#2F5BFF}
.pill{background:var(--ink);color:#fff!important;padding:8px 18px;border-radius:99px}
.pill:hover{background:#2F5BFF}

/* hero */
.hero{--a:#2F5BFF;transition:--a .7s;display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(28px,5vw,64px);align-items:center;padding:clamp(40px,7vw,92px) clamp(18px,5vw,64px);
  background:radial-gradient(900px 520px at 85% 30%,color-mix(in srgb,var(--a) 20%,transparent),transparent 70%)}
.avail{display:inline-flex;gap:10px;align-items:center;margin:0 0 20px;font-size:.92rem;font-weight:500;color:var(--mute)}
.dot{width:9px;height:9px;border-radius:50%;background:#1FB36B;animation:ping 2s infinite}
@keyframes ping{0%{box-shadow:0 0 0 0 #1FB36B88}70%{box-shadow:0 0 0 10px #1FB36B00}100%{box-shadow:0 0 0 0 #1FB36B00}}
.hero h1{font-size:clamp(2.3rem,5vw,4.2rem);font-weight:800}
.w{display:inline-block;opacity:0;transform:translateY(24px);animation:rise .7s cubic-bezier(.2,.8,.2,1) forwards}
.w2{animation-delay:.15s}
@keyframes rise{to{opacity:1;transform:none}}
.rot{color:var(--a);overflow:hidden;vertical-align:bottom;padding-bottom:.08em}
.rot-in{display:inline-block;animation:slide .5s cubic-bezier(.2,.8,.2,1)}
@keyframes slide{from{transform:translateY(100%);opacity:0}to{transform:none;opacity:1}}
.sub{max-width:54ch;margin:22px 0 26px;color:var(--mute);font-size:1.08rem}
.actions{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-block;padding:13px 24px;border-radius:12px;font-weight:700;border:2px solid var(--ink);transition:transform .2s,background .2s,color .2s}
.btn:hover{transform:translateY(-2px)}
.btn.primary{background:var(--ink);color:#fff}
.btn.primary:hover{background:#2F5BFF;border-color:#2F5BFF}
.btn.big{font-size:1.2rem;padding:16px 30px}
.picker{display:flex;flex-wrap:wrap;gap:8px;margin-top:28px}
.picker button{padding:7px 15px;border-radius:99px;border:1.5px solid var(--line);background:#fff;font:500 .85rem 'DM Sans';color:var(--ink);cursor:pointer;transition:all .25s}
.picker button:hover{border-color:var(--a)}
.picker button.on{background:var(--a);border-color:var(--a);color:#fff}

.stage{position:relative;padding:0 0 28px 0;animation:rise .8s .4s both}
.site{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:0 30px 70px -30px color-mix(in srgb,var(--a) 70%,#14213D)}
.bar,.thumb-bar{display:flex;align-items:center;gap:5px;padding:9px 12px;background:#E4E9F2;font-size:.72rem;color:var(--mute)}
.bar i,.thumb-bar i{width:8px;height:8px;border-radius:50%;background:#B9C3D6}
.bar span,.thumb-bar span{margin-left:8px}
.site-nav{display:flex;align-items:center;gap:14px;padding:14px 20px}
.mark{width:22px;height:22px;border-radius:7px;background:var(--a);margin-right:auto}
.site-nav u{width:34px;height:6px;border-radius:3px;background:#D7DEEA}
.site-hero{padding:26px 22px 30px;background:linear-gradient(135deg,color-mix(in srgb,var(--a) 14%,#fff),#fff 70%);min-height:260px;animation:fadeup .55s both}
@keyframes fadeup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.site-hero h3{font-size:clamp(1.4rem,2.6vw,2rem);max-width:15ch;color:var(--ink)}
.site-cta{display:inline-block;margin:18px 0;padding:10px 18px;border-radius:10px;background:var(--a);color:#fff;font-weight:700;font-size:.85rem}
.site-hero ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.site-hero li{font-size:.76rem;font-weight:500;padding:5px 11px;border-radius:99px;background:#fff;border:1px solid color-mix(in srgb,var(--a) 35%,#fff);color:var(--ink)}
.float{position:absolute;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 18px 40px -20px #14213D66}
.dash{right:-14px;bottom:0;width:150px;padding:12px;animation:fadeup .6s .15s both}
.dash p{margin:0 0 8px;font-size:.7rem;font-weight:700;color:var(--mute)}
.bars{display:flex;align-items:flex-end;gap:6px;height:56px}
.bars b{flex:1;border-radius:4px 4px 0 0;background:var(--a);height:var(--h);transform-origin:bottom;animation:grow .6s both}
@keyframes grow{from{transform:scaleY(0)}to{transform:none}}
.ok{left:-12px;bottom:46px;padding:9px 14px;font-size:.78rem;font-weight:700;display:flex;gap:8px;align-items:center;animation:fadeup .6s .3s both}
.ok::before{content:"";width:9px;height:9px;border-radius:50%;background:#1FB36B}

.facts{display:grid;grid-template-columns:repeat(4,1fr);margin:0 clamp(18px,5vw,64px);border-top:2px solid var(--ink);border-bottom:1px solid var(--line)}
.facts div{padding:22px 18px 22px 0;display:flex;flex-direction:column}
.facts b{font:800 1.7rem 'Bricolage Grotesque'}
.facts span{color:var(--mute);font-size:.92rem;max-width:22ch}

.sec{padding:clamp(56px,8vw,104px) clamp(18px,5vw,64px)}
.sec.tint{background:#fff;border-block:1px solid var(--line)}
.sec h2{font-size:clamp(1.9rem,3.8vw,3rem);font-weight:800}
.lead{color:var(--mute);margin:12px 0 0;max-width:58ch;font-size:1.05rem}

/* work */
.projects{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:40px}
.proj{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:20px;display:flex;flex-direction:column;gap:12px;transition:transform .3s,box-shadow .3s}
.proj:hover{transform:translateY(-6px);box-shadow:0 28px 50px -30px var(--tint)}
.proj h3{font-size:1.5rem}
.proj p{margin:0;color:var(--mute)}
.proj .tag{font-size:.82rem;font-weight:700;color:var(--ink);margin-top:6px}
.proj ul{margin:0;padding:0;list-style:none;display:grid;gap:6px;font-size:.95rem}
.proj li{padding-left:22px;position:relative}
.proj li::before{content:"";position:absolute;left:0;top:.62em;width:12px;height:3px;border-radius:2px;background:var(--tint)}
.thumb{border-radius:12px;overflow:hidden;border:1px solid var(--line);background:#F7F9FC}
.frame{position:relative;overflow:hidden;background:#fff}
.frame iframe{position:absolute;top:0;left:0;width:1280px;height:800px;border:0;transform-origin:0 0;background:#fff}
.loading{position:absolute;inset:0;display:grid;place-items:center;font-size:.85rem;color:var(--mute);background:#F7F9FC;z-index:1;animation:pulse 1.4s infinite}
@keyframes pulse{50%{opacity:.5}}
.live{margin-left:auto;display:inline-flex;align-items:center;gap:5px;color:#1B8F57;font-size:.68rem}
.live s{width:7px;height:7px;border-radius:50%;background:#1FB36B;animation:ping 2s infinite}
.toggle{width:100%;padding:8px;border:0;border-top:1px solid var(--line);background:#fff;font:500 .78rem 'DM Sans';color:var(--mute);cursor:pointer}
.toggle:hover{color:#2F5BFF}
.visit{margin-top:auto;font-weight:700;border-bottom:2px solid var(--tint,#2F5BFF);align-self:flex-start;padding-bottom:2px}
.visit:hover{color:#2F5BFF}

/* industries */
.inds{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:38px}
.ind{position:relative;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:22px 18px 18px;overflow:hidden;transition:transform .25s,border-color .25s,background .25s}
.ind::before{content:"";position:absolute;left:0;top:0;height:4px;width:100%;background:var(--a,var(--ink));transform-origin:left;transform:scaleX(.25);transition:transform .35s}
.ind:hover{transform:translateY(-4px);border-color:var(--a,var(--ink));background:color-mix(in srgb,var(--a,#14213D) 7%,#fff)}
.ind:hover::before{transform:none}
.ind h3{font-size:1.3rem;margin:14px 0 10px}
.ind ul{list-style:none;margin:0;padding:0;display:grid;gap:5px;font-size:.9rem;color:var(--mute)}
.badge{font-size:.72rem;font-weight:700;padding:3px 10px;border-radius:99px;border:1px solid var(--line);color:var(--mute);background:#fff}
.badge.done{background:var(--a);border-color:var(--a);color:#fff}
.ind.more{display:flex;flex-direction:column;gap:10px;background:var(--ink);color:#fff;border-color:var(--ink)}
.ind.more::before{display:none}
.ind.more h3{margin:0}
.ind.more p{margin:0;color:#B8C3DA;font-size:.92rem}
.ind.more .visit{color:#fff;border-color:var(--gold)}
.ind.more:hover{background:var(--ink)}

/* services */
.svc{display:grid;grid-template-columns:repeat(3,1fr);margin-top:38px;border-top:2px solid var(--ink)}
.svc article{padding:24px 24px 26px 0;border-bottom:1px solid var(--line)}
.svc h3{font-size:1.3rem;margin-bottom:8px}
.svc p{margin:0 0 10px;color:var(--mute)}
.svc small{font-weight:700;font-size:.82rem}

.tabs{display:flex;gap:8px;margin:28px 0 22px;flex-wrap:wrap}
.tabs button{padding:9px 20px;border-radius:99px;border:1.5px solid var(--line);background:transparent;font:500 .95rem 'DM Sans';color:var(--ink);cursor:pointer;transition:all .2s}
.tabs button:hover{border-color:var(--ink)}
.tabs button.on{background:var(--ink);color:#fff;border-color:var(--ink)}
.chips{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:12px;min-height:110px;align-content:flex-start}
.chips li{padding:12px 20px;border-radius:12px;background:var(--bg);border:1px solid var(--line);font-weight:500;opacity:0;animation:rise .45s forwards}

.steps{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,1fr)}
.steps li{padding:0 22px 0 0;position:relative}
.steps li::before{content:"";position:absolute;top:19px;left:44px;right:8px;height:2px;background:var(--line)}
.steps li:last-child::before{display:none}
.n{position:relative;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--ink);color:#fff;font:700 1rem 'Bricolage Grotesque';margin-bottom:16px}
.steps h3{font-size:1.25rem;margin-bottom:6px}
.steps p{margin:0;color:var(--mute);font-size:.95rem}

.contact{text-align:center;background:var(--ink);color:#fff}
.contact .lead{color:#B8C3DA;margin:14px auto 30px}
.contact .btn.primary{background:var(--gold);color:var(--ink);border-color:var(--gold)}
.contact .btn.primary:hover{background:#fff;border-color:#fff}
.links{display:flex;gap:26px;justify-content:center;margin-top:30px;font-weight:500}
.links a{border-bottom:1.5px solid #fff4}
.links a:hover{border-color:var(--gold)}
footer{padding:22px;text-align:center;color:var(--mute);font-size:.85rem}

@media (max-width:980px){
  .hero,.projects{grid-template-columns:1fr}
  .stage{margin:0 14px}
  .facts,.inds{grid-template-columns:1fr 1fr}
  .svc{grid-template-columns:1fr 1fr}
  .steps{grid-template-columns:1fr 1fr;row-gap:32px}
  .steps li::before{display:none}
}
@media (max-width:560px){
  .inds,.svc,.steps{grid-template-columns:1fr}
  .dash{display:none}
}
@media (prefers-reduced-motion:reduce){
  .pf *{animation:none!important;transition:none!important}
  .w,.stage,.chips li{opacity:1!important;transform:none!important}
}

/* Ensure the static hero heading remains dark even if site-wide styles
   assign white text to heading spans. */
.pf .hero h1 .w1 {
  color: var(--ink) !important;
}
.pf .hero h1 .w2 {
  color: var(--a) !important;
}

/* ───────── Contrast, polish and responsive refinements ───────── */
/* Explicit foreground colors prevent inherited/global white text from
   disappearing on the light sections of the portfolio. */
.pf,
.pf main,
.pf .sec:not(.contact),
.pf .facts,
.pf .proj,
.pf .ind:not(.more),
.pf .svc article,
.pf .steps li,
.pf footer {
  color: var(--ink);
}
.pf .sec:not(.contact) p,
.pf .proj p,
.pf .svc p,
.pf .steps p,
.pf .facts span,
.pf .ind:not(.more) ul,
.pf footer {
  color: var(--mute);
}
.pf .proj h3,
.pf .ind:not(.more) h3,
.pf .svc h3,
.pf .steps h3,
.pf .sec:not(.contact) h2 {
  color: var(--ink);
}
.pf .nav,
.pf .nav a,
.pf .logo,
.pf .nav nav a:not(.pill) {
  color: var(--ink);
}
.pf .nav nav a:not(.pill):hover { color: #244DE0; }
.pf .pill,
.pf .btn.primary,
.pf .tabs button.on,
.pf .picker button.on,
.pf .ind.more,
.pf .contact {
  color: #fff;
}
.pf .ind.more p,
.pf .contact .lead { color: #D5DEEF; }
.pf .ind.more .visit,
.pf .contact .links a { color: #fff; }
.pf .btn:not(.primary) { color: var(--ink); background: #fff; }
.pf .toggle { color: #43516B; }
.pf .badge { color: #43516B; }
.pf .badge.done { color: #fff; }
.pf .chips li { color: var(--ink); }
.pf .site-hero h3,
.pf .site-hero li { color: var(--ink); }
.pf .site-cta { color: #fff; }

/* Clearer hierarchy and more deliberate card treatment. */
.pf .sec { scroll-margin-top: 82px; }
.pf .proj,
.pf .ind,
.pf .svc article {
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}
.pf .proj { box-shadow: 0 8px 28px rgba(20,33,61,.045); }
.pf .proj:hover { box-shadow: 0 22px 48px rgba(20,33,61,.12); }
.pf .svc article { padding-right: 28px; }
.pf .svc article:hover { transform: translateY(-3px); }
.pf .visit { color: var(--ink); }
.pf .visit:hover { color: #244DE0; }
.pf .contact .btn.primary { color: #14213D; }
.pf .contact .links a { color: #fff; }
.pf button { -webkit-tap-highlight-color: transparent; }

/* Small screens: keep navigation usable and prevent floating previews
   from being clipped or overlapping the hero copy. */
@media (max-width: 700px) {
  .pf .hero { padding-top: 42px; }
  .pf .hero h1 { font-size: clamp(2.25rem, 10vw, 3.5rem); }
  .pf .stage { margin: 0 8px; }
  .pf .ok { left: -6px; bottom: 38px; }
  .pf .facts { gap: 0 12px; }
  .pf .facts div { padding: 16px 4px 16px 0; }
  .pf .facts b { font-size: 1.4rem; }
  .pf .sec { padding-top: 58px; padding-bottom: 58px; }
  .pf .projects { gap: 20px; }
  .pf .proj { padding: 14px; }
  .pf .contact .btn.big { max-width: 100%; overflow-wrap: anywhere; font-size: 1rem; }
}
@media (max-width: 420px) {
  .pf .facts { grid-template-columns: 1fr 1fr; }
  .pf .picker button { padding: 7px 11px; }
  .pf .dash { display: none; }
}

/* ───────── Full-bleed reset (removes dark side gutters from default Vite/CRA styles) ───────── */
html,body,#root,#__next{margin:0!important;padding:0!important;max-width:none!important;width:100%!important;min-width:0!important;display:block!important;text-align:left!important;background:#EEF2F7!important;color-scheme:light!important}
html{scroll-behavior:smooth}
body{place-items:initial!important;overflow-x:hidden}
.pf{width:100%;overflow-x:clip}
.pf button{font-family:inherit}
.pf a,.pf a:hover{text-decoration:none}

/* ───────── Motion ───────── */
.rv{opacity:0}
.rv.in{opacity:1;animation:revealUp .75s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes revealUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
.prog{position:fixed;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#2F5BFF,#FFB627);transform-origin:left;z-index:30}
.totop{position:fixed;right:18px;bottom:18px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:var(--ink);color:#fff!important;font-size:1.2rem;z-index:20;opacity:0;transform:translateY(16px);pointer-events:none;transition:all .3s;box-shadow:0 10px 24px -10px #14213D99}
.totop.show{opacity:1;transform:none;pointer-events:auto}
.totop:hover{background:#2F5BFF}
.hero{position:relative;overflow:hidden}
.hero>*{position:relative;z-index:1}
.hero::before,.hero::after{content:"";position:absolute;border-radius:50%;filter:blur(80px);z-index:0;pointer-events:none}
.hero::before{width:440px;height:440px;background:color-mix(in srgb,var(--a) 24%,transparent);top:-140px;left:-120px;animation:drift 13s ease-in-out infinite alternate}
.hero::after{width:360px;height:360px;background:color-mix(in srgb,var(--a) 16%,transparent);bottom:-120px;right:20%;animation:drift 17s ease-in-out infinite alternate-reverse}
@keyframes drift{to{transform:translate(70px,50px) scale(1.15)}}
.stage .site{animation:bob 6s ease-in-out infinite}
.float.dash{animation:fadeup .6s .15s both,bob 5s 1s ease-in-out infinite}
.float.ok{animation:fadeup .6s .3s both,bob 7s 1.4s ease-in-out infinite reverse}
@keyframes bob{50%{transform:translateY(-8px)}}
.mq{overflow:hidden;border-block:1px solid var(--line);background:#fff;padding:16px 0}
.mq-t{display:flex;width:max-content;animation:mq 38s linear infinite}
.mq:hover .mq-t{animation-play-state:paused}
@keyframes mq{to{transform:translateX(-50%)}}
.mq span{display:flex}
.mq b{display:flex;align-items:center;gap:36px;padding-right:36px;font:700 1.05rem 'Bricolage Grotesque',sans-serif;color:var(--mute);white-space:nowrap}
.mq b::after{content:"";width:7px;height:7px;border-radius:50%;background:#2F5BFF}

/* ───────── Nav: mobile menu ───────── */
.burger{display:none;flex-direction:column;gap:5px;width:44px;height:44px;align-items:center;justify-content:center;background:transparent;border:0;cursor:pointer;padding:0}
.burger i{display:block;width:22px;height:2px;border-radius:2px;background:var(--ink);transition:transform .3s,opacity .3s}
.burger.x i:nth-child(1){transform:translateY(7px) rotate(45deg)}
.burger.x i:nth-child(2){opacity:0}
.burger.x i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}

/* ───────── Extra sections ───────── */
.stack{display:flex;flex-wrap:wrap;gap:6px}
.stack span{font-size:.76rem;font-weight:500;padding:4px 10px;border-radius:99px;background:var(--bg);border:1px solid var(--line)}
.proj .role{font-size:.9rem}
.about{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,72px);align-items:start}
.about-l p{margin:18px 0 0;color:var(--mute);font-size:1.05rem;max-width:56ch}
.why{display:grid;gap:14px}
.why-i{display:flex;gap:16px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;transition:transform .25s,border-color .25s,box-shadow .25s}
.why-i:hover{transform:translateX(6px);border-color:#2F5BFF;box-shadow:0 16px 36px -22px #2F5BFF}
.why-i span{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--ink);color:#fff;font:700 .95rem 'Bricolage Grotesque'}
.why-i h3{font-size:1.1rem;margin-bottom:4px}
.why-i p{margin:0;color:var(--mute);font-size:.93rem}
.pf .svc article{border-bottom:1px solid var(--line)}
.pk{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:38px;align-items:stretch}
.pk-c{position:relative;display:flex;flex-direction:column;gap:12px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:26px 22px;transition:transform .3s,box-shadow .3s}
.pk-c:hover{transform:translateY(-8px);box-shadow:0 30px 50px -30px #14213D88}
.pk-c h3{font-size:1.5rem}
.pk-c p{margin:0;color:var(--mute)}
.pk-c ul{list-style:none;margin:6px 0 10px;padding:0;display:grid;gap:9px;font-size:.95rem}
.pk-c li{padding-left:24px;position:relative}
.pk-c li::before{content:"";position:absolute;left:3px;top:.4em;width:6px;height:11px;border:solid #1FB36B;border-width:0 2.5px 2.5px 0;transform:rotate(40deg)}
.pk-c .btn{margin-top:auto;text-align:center}
.pk-c.pop{background:var(--ink);border-color:var(--ink);color:#fff}
.pf .pk-c.pop h3,.pf .pk-c.pop li{color:#fff}
.pf .pk-c.pop p{color:#C5CFE4}
.pk-c.pop .btn{background:var(--gold);border-color:var(--gold);color:var(--ink)}
.pop-t{position:absolute;top:-12px;left:22px;background:var(--gold);color:var(--ink);font-size:.75rem;font-weight:700;padding:4px 12px;border-radius:99px}
.faqs{max-width:820px;margin-top:34px;display:grid;gap:12px}
.faq{background:var(--bg);border:1px solid var(--line);border-radius:14px;transition:border-color .25s,background .25s}
.faq.open{border-color:#2F5BFF;background:#fff}
.faq button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 20px;background:transparent;border:0;text-align:left;font:700 1.02rem 'DM Sans',sans-serif;color:var(--ink);cursor:pointer}
.faq i{flex:none;position:relative;width:18px;height:18px}
.faq i::before,.faq i::after{content:"";position:absolute;left:0;top:8px;width:18px;height:2px;background:var(--ink);transition:transform .3s}
.faq i::after{transform:rotate(90deg)}
.faq.open i::after{transform:rotate(0)}
.faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease}
.faq.open .faq-a{grid-template-rows:1fr}
.faq-a>div{overflow:hidden}
.faq-a p{margin:0;padding:0 20px 20px;color:var(--mute)}
.contact{text-align:left}
.contact-in{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,72px);align-items:center;max-width:1100px;margin:0 auto}
.contact .lead{margin:14px 0 26px}
.mail{display:inline-block;font:800 clamp(1.1rem,2.4vw,1.6rem) 'Bricolage Grotesque',sans-serif;color:var(--gold)!important;border-bottom:2px solid currentColor;overflow-wrap:anywhere}
.cform{display:grid;gap:14px;background:#fff;color:var(--ink);border-radius:20px;padding:24px;box-shadow:0 30px 60px -30px #000}
.cform label{display:grid;gap:6px;font-size:.85rem;font-weight:700;color:var(--ink)}
.cform input,.cform select,.cform textarea{width:100%;padding:11px 12px;border:1.5px solid var(--line);border-radius:10px;font:400 .95rem 'DM Sans',sans-serif;color:var(--ink);background:#fff;transition:border-color .2s,box-shadow .2s}
.cform input:focus,.cform select:focus,.cform textarea:focus{outline:none;border-color:#2F5BFF;box-shadow:0 0 0 4px #2F5BFF22}
.cform .btn{cursor:pointer;font-size:1rem;color:#fff!important}
.cform .btn:hover{background:#2F5BFF}
.cform small{color:var(--mute);font-size:.78rem}
.pf footer{background:#fff;border-top:1px solid var(--line);padding:34px clamp(18px,5vw,64px) 22px;text-align:left}
.foot{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
.foot div{display:flex;flex-direction:column}
.foot b{font:800 1.15rem 'Bricolage Grotesque',sans-serif;color:var(--ink)}
.foot nav{display:flex;gap:20px;flex-wrap:wrap;font-weight:500}
.foot nav a:hover{color:#2F5BFF}
.pf footer p{margin:22px 0 0;font-size:.82rem}

/* ───────── Responsive ───────── */
@media (max-width:980px){
  .burger{display:flex}
  .pf .nav{position:sticky;flex-wrap:wrap}
  .pf .nav nav{position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;gap:0;background:#fff;border-bottom:1px solid var(--line);max-height:0;overflow:hidden;transition:max-height .4s ease}
  .pf .nav nav.open{max-height:460px}
  .pf .nav nav a{display:block!important;padding:14px clamp(18px,5vw,64px);border-top:1px solid var(--line)}
  .pf .nav nav .pill{margin:12px clamp(18px,5vw,64px);text-align:center;border-radius:12px}
  .about,.contact-in{grid-template-columns:1fr}
  .pk{grid-template-columns:1fr;max-width:520px}
}
@media (max-width:560px){
  .stage{margin:0 4px}
  .cform{padding:18px}
  .totop{right:12px;bottom:12px}
}

/* Contact heading: always white on the dark section */
.pf .contact h2,
.pf .contact .contact-l h2 { color: #fff !important; }

/* Stats: big numbers (the count-up span was inheriting the small caption style) */
.pf .facts b{font-size:clamp(2.2rem,4.5vw,3.4rem);line-height:1.05;margin-bottom:6px;color:var(--ink)}
.pf .facts b span{font:inherit;color:inherit;max-width:none;display:inline}
.pf .facts div>span{font-size:.95rem;color:var(--mute);max-width:24ch}
`;