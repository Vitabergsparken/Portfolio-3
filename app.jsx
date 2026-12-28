/* global React, ReactDOM, TopNav, Landing, About, CaseStudy, WorkIndex, Resume,
   QuickNav, StartChoice, OneMinute,
   TweaksPanel, useTweaks, TweakSection, TweakToggle, TweakSlider, TweakColor, TweakRadio */

const { useState: useS, useEffect: useE } = React;

const DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#D1FE1B",
  "idleSpin": true,
  "momentum": 0.925,
  "aboutEmphasis": "accent",
  "cloudDrift": 26,
  "decoSize": 0.9,
  "auraBlur": 30
} /*EDITMODE-END*/;

// "home" asks how the visitor wants to browse. "one" is the one-minute version,
// "explore" is the cube. The first two share their own menu (QuickNav); on
// "explore" the menu bar starts closed, since the cube is the menu there.
const QUICK_PAGES = ["home", "one"];
const menuStartsOpen = (page) => !QUICK_PAGES.includes(page) && page !== "explore";

function App() {
  const [t, setTweak] = useTweaks(DEFAULTS);
  const [route, setRoute] = useS({ page: "home", id: null });
  const [menuOpen, setMenuOpen] = useS(false);

  // Hash routing — so refresh keeps the page and external links work.
  useE(() => {
    const apply = () => {
      const h = window.location.hash.replace(/^#/, "");
      if (!h) {setRoute({ page: "home", id: null });setMenuOpen(false);return;}
      const [page, id] = h.split("/");
      const p = page || "home";
      setRoute({ page: p, id: id || null });
      setMenuOpen(menuStartsOpen(p));
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const navigate = (page, id) => {
    const hash = id ? `${page}/${id}` : page === "home" ? "" : page;
    window.location.hash = hash;
    setRoute({ page, id: id || null });
    setMenuOpen(menuStartsOpen(page));
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Reveal: once App has mounted (React + Babel are ready), fade the content
  // in and fade the boot loader out, then drop the loader from the DOM.
  useE(() => {
    const reveal = () => {
      document.body.classList.add("app-ready");
      const loader = document.getElementById("app-loader");
      if (loader) setTimeout(() => loader.remove(), 500);
    };
    // next frame, so the opacity transition has a start value to animate from
    const id = requestAnimationFrame(() => requestAnimationFrame(reveal));
    return () => cancelAnimationFrame(id);
  }, []);

  const showFooter = route.page !== "explore";

  return (
    <div className="frame" style={{ "--accent": t.accent, "--face-blur": `${t.auraBlur}px`, "--deco-scale": t.decoSize }}>
      {QUICK_PAGES.includes(route.page) ?
      <QuickNav onNavigate={navigate} /> :
      <TopNav
        route={route}
        onNavigate={navigate}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)} />
      }
      

      <main className="pds-page" style={{ display: 'flex', flexDirection: 'column' }}>
        {route.page === "home" && <StartChoice onNavigate={navigate} />}
        {route.page === "one" && <OneMinute route={route} />}
        {route.page === "explore" &&
        <Landing
          onNavigate={navigate}
          idleSpin={t.idleSpin}
          momentum={t.momentum}
          aboutEmphasis={t.aboutEmphasis}
          drift={t.cloudDrift} />

        }
        {route.page === "about" && <About onNavigate={navigate} />}
        {route.page === "work" && <WorkIndex onNavigate={navigate} />}
        {route.page === "case" && <CaseStudy id={route.id || "inamo"} onNavigate={navigate} />}
        {route.page === "resume" && <Resume />}
      </main>

      {showFooter &&
      <footer className="foot" style={{ backgroundColor: "rgb(227, 224, 255)" }}>
          <div style={{ color: "rgb(0, 0, 0)" }}>Leo Stider - {new Date().getFullYear()}</div>
          <div className="foot__links">
            <a href="mailto:leostider@gmail.com" target="_blank" rel="noopener noreferrer" style={{ color: "rgb(0, 0, 0)" }}>Email</a>
            <a href="tel:+46720116696" target="_blank" rel="noopener noreferrer" style={{ color: "rgb(0, 0, 0)" }}>Phone</a>
            <a href="https://www.linkedin.com/in/leo-stider-0b781028b/" target="_blank" rel="noopener noreferrer" style={{ color: "rgb(0, 0, 0)" }}>LinkedIn</a>
          </div>
        </footer>
      }

      <TweaksPanel title="Tweaks">
        <TweakSection label="Cube backdrop" />
        <TweakSlider
          label="Cloud drift"
          value={t.cloudDrift}
          min={0}
          max={60}
          step={2}
          onChange={(v) => setTweak("cloudDrift", v)} />
        
        <TweakSlider
          label="Decoration size"
          value={t.decoSize}
          min={0.6}
          max={1.3}
          step={0.05}
          onChange={(v) => setTweak("decoSize", v)} />
        
        <TweakSlider
          label="Face blur"
          value={t.auraBlur}
          min={0}
          max={60}
          step={2}
          onChange={(v) => setTweak("auraBlur", v)} />
        
        <TweakSection label="Cube" />
        <TweakToggle
          label="Idle auto-spin"
          value={t.idleSpin}
          onChange={(v) => setTweak("idleSpin", v)} />
        
        <TweakSlider
          label="Drag momentum"
          value={t.momentum}
          min={0.85}
          max={0.985}
          step={0.005}
          onChange={(v) => setTweak("momentum", v)} />
        
        <TweakSection label="About face" />
        <TweakRadio
          label='"shipped" emphasis'
          value={t.aboutEmphasis}
          options={["accent", "scale", "flat"]}
          onChange={(v) => setTweak("aboutEmphasis", v)} />

        <TweakSection label="Accent" />
        <TweakColor
          label="Brand accent"
          value={t.accent}
          options={["#D1FE1B", "#07070D", "#E3E0FF"]}
          onChange={(v) => setTweak("accent", v)} />
        
      </TweaksPanel>
    </div>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);