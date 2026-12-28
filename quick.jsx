/* global React, LoopModel, Resume, CASES, CASE_ORDER */
// quick.jsx — the first thing a visitor meets: choose how to browse (StartChoice),
// the one-minute version (OneMinute) and the menu those two pages share (QuickNav).

const { useState: useStateQ, useEffect: useEffectQ, useRef: useRefQ } = React;

const CONTACT_EMAIL = "leostider@gmail.com";

function QuickNav({ onNavigate }) {
  const [open, setOpen] = useStateQ(false);
  const resume = useRefQ(null);
  const go = (page, id) => {setOpen(false);onNavigate(page, id);};
  return (
    <React.Fragment>
      <nav className="topnav topnav--quick" data-open={open ? "" : undefined}>
        <div className="topnav__bar">
          <button type="button" className="topnav__brand" onClick={() => go("home")}>LEO STIDER</button>
          <div className="topnav__right">
            <button type="button" className="topnav__link" onClick={() => go("about")}>About</button>
            <button type="button" className="topnav__link" onClick={() => {setOpen(false);resume.current.showModal();}}>Resume</button>
            <button type="button" className="topnav__link" onClick={() => go("one", "contact")}>Contact</button>
            <button type="button" className="topnav__toggle" aria-expanded={open} aria-controls="quick-projects" onClick={() => setOpen((o) => !o)}>
              Projects <span className="chev" aria-hidden>▾</span>
            </button>
          </div>
        </div>
        <div className="topnav__menu" id="quick-projects" aria-hidden={!open}>
          {CASE_ORDER.map((id) =>
          <button key={id} type="button" className="topnav__link" tabIndex={open ? 0 : -1} onClick={() => go("case", id)}>
              {CASES[id].cubeLabel.split(" — ").pop()}
            </button>
          )}
        </div>
      </nav>
      <dialog className="quick-dialog" ref={resume} aria-label="Resume" onClick={(e) => {if (e.target === e.currentTarget) e.currentTarget.close();}}>
        <div className="quick-dialog__bar">
          <button type="button" className="pds-btn pds-btn--sm" onClick={() => resume.current.close()}>Close</button>
        </div>
        <Resume />
      </dialog>
    </React.Fragment>);

}

function StartChoice({ onNavigate }) {
  const choices = [
  { page: "one", label: "1 minute" },
  { page: "explore", label: "Explore at my own pace" }];

  return (
    <section className="choose">
      <h1>How do you want to browse?</h1>
      <div className="pds-rows">
        {choices.map((c) =>
        <button key={c.page} type="button" className="pds-row" onClick={() => onNavigate(c.page)}>
            <span className="pds-row__body"><span className="pds-row__title">{c.label}</span></span>
            <span className="pds-row__cue">Start →</span>
          </button>
        )}
      </div>
    </section>);

}

const WORK_LISTS = [
{ title: "I prefer", items: [
  "Finding solutions where your industry doesn't look",
  "Working out how a new feature should work",
  "Making complicated systems easier to learn",
  "Projects where I can test with real users",
  "Working hybrid"] },
{ title: "I'd rather not", items: [
  "Only maintain a design system",
  "Work on projects where the problem and the method are set",
  "Meet precise expectations without precise research",
  "Work alone from handover to results",
  "Relocate"] }];

// The site is static, so Send hands the message to the visitor's own mail app.
function ContactForm() {
  const [sent, setSent] = useStateQ(false);
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k) => String(f.get(k) || "").trim();
    const from = [get("name"), get("company")].filter(Boolean).join(", ");
    const body = `${get("message")}\n\n${from}\n${get("email")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Message from ${from}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="contact" onSubmit={send}>
      <label>Name <input type="text" name="name" autoComplete="name" required /></label>
      <label>Company (if you have one) <input type="text" name="company" autoComplete="organization" /></label>
      <label>What can I help you with? <small>A problem to solve, an idea to explore or something to build.</small>
        <textarea name="message" rows="5" required></textarea></label>
      <label>Your email <input type="email" name="email" autoComplete="email" required /></label>
      <button type="submit" className="pds-btn pds-btn--primary pds-btn--lg">Send</button>
      <p role="status" hidden={!sent}>Your mail app opens with the message, ready to send. If it doesn't, write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </form>);

}

function OneMinute({ route }) {
  // depends on the route object, not its id: pressing Contact again, after
  // scrolling away from it, sets a new route with the same id
  useEffectQ(() => {
    if (route.id === "contact") document.getElementById("contact").scrollIntoView({ behavior: "instant" });
  }, [route]);
  return (
    <article className="case one-minute">
      <h1 className="case__title">Hi, I'm Leo, a <em>UX designer</em> based in Stockholm.</h1>
      <p className="case__intro">I learn as I go, and I think a lot about people's time, including yours.</p>

      <section className="case__section">
        <h2>What work I prefer</h2>
        <div className="kmodel lists">
          {WORK_LISTS.map((l) =>
          <div key={l.title}>
              <p className="kmodel__headline">{l.title}</p>
              <ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          )}
        </div>
      </section>

      <section className="case__section">
        <h2>An example of my work</h2>
        <h3>Jobbagenten</h3>
        <p>I built an agent that looks for jobs for me and gets to know me along the way.</p>
        <LoopModel />
        <p>I designed it, built it with Claude Code, and I continuously improve it as I'm using it.</p>
      </section>

      <section className="case__section" id="contact">
        <h2>Contact</h2>
        <ContactForm />
      </section>
    </article>);

}

Object.assign(window, { QuickNav, StartChoice, OneMinute });
