import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  bg:      '#0C0A08',
  surface: '#131110',
  ink:     '#EAE5DA',
  dim:     '#7A7268',
  ghost:   '#1E1B18',
  rule:    '#252118',
  gold:    '#C9A84C',
};

const WORK = [
  {
    num: '01', company: 'Super.money', role: 'Frontend Engineer',
    period: 'Mar 2025 — Present', type: 'Consumer Fintech',
    metrics: ['₹100Cr+ monthly payments', '3 product flows shipped', 'Live inside Flipkart app'],
  },
  {
    num: '02', company: 'Tessell', role: 'Founding Engineer',
    period: 'Aug 2021 — Jan 2025', type: 'Enterprise SaaS',
    metrics: ['Built UI from zero', '$100M+ Series A', '20+ enterprise clients · 2 Big 4'],
  },
  {
    num: '03', company: 'Flipkart', role: 'Software Developer',
    period: 'Sep 2018 — Jul 2021', type: 'E-commerce Scale',
    metrics: ['70,000+ queries daily', 'F1 > 0.9 NLP accuracy', '50+ ops team members'],
  },
  {
    num: '04', company: 'Liv.ai', role: 'Full Stack Developer',
    period: 'Feb 2018 — Sep 2018', type: 'ASR · Acquired by Flipkart',
    metrics: ['ASR training & transcription tool', '50+ ops personnel', 'IVR state machines for 10+ clients'],
  },
];

const PRINCIPLES = [
  { n: 'I',   t: 'Contracts before code',      b: 'Schemas, API shapes, and failure modes exist on paper before the first commit. The type system is the only source of truth.' },
  { n: 'II',  t: 'Anti-patterns named upfront', b: 'Every project has an explicit list of what the codebase must never become. Prevention beats refactor by an order of magnitude.' },
  { n: 'III', t: 'Lint enforces architecture',  b: 'ESLint rules encode layer boundaries, cross-cutting invariants, and tenant context requirements. The same rules, at compile time.' },
  { n: 'IV',  t: 'Deterministic over ML',       b: 'Where a rule-based algorithm is good enough, it wins. Testable, predictable, debuggable — no model drift, no eval pipeline.' },
];

const STACK = ['React', 'TypeScript', 'Node.js', 'React Native', 'Expo', 'Fastify', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ'];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400;1,500&family=Jost:wght@300;400;500&family=DM+Sans:opsz,wght@9..40,300;9..40,400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{overflow-x:hidden;}
::selection{background:#C9A84C30;color:#EAE5DA;}

.cur-dot{position:fixed;pointer-events:none;z-index:9997;width:6px;height:6px;border-radius:50%;background:#EAE5DA;transform:translate(-50%,-50%);mix-blend-mode:difference;}
.cur-ring{position:fixed;pointer-events:none;z-index:9996;width:38px;height:38px;border-radius:50%;border:1px solid #7A7268;transform:translate(-50%,-50%);transition:width .3s,height .3s,border-color .3s;mix-blend-mode:difference;}
.cx .cur-ring{width:58px;height:58px;border-color:#C9A84C;}

.grain{position:fixed;inset:0;pointer-events:none;z-index:9000;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:200px;opacity:.028;mix-blend-mode:screen;}

@keyframes charIn{from{transform:translateY(108%);}to{transform:translateY(0);}}
@keyframes fi{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
@keyframes mq{from{transform:translateX(0);}to{transform:translateX(-50%);}}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}

.cm{display:inline-block;overflow:hidden;vertical-align:bottom;line-height:1.12;padding-bottom:.05em;}
.ch{display:inline-block;animation:charIn .88s cubic-bezier(.16,1,.3,1) both;}

[data-r]{opacity:0;transform:translateY(22px);transition:opacity .75s cubic-bezier(.16,1,.3,1),transform .75s cubic-bezier(.16,1,.3,1);}
[data-r].v{opacity:1;transform:translateY(0);}

.wr{border-top:1px solid #252118;padding:28px 0;display:grid;grid-template-columns:52px 1fr 32px;gap:0 28px;align-items:start;cursor:none;transition:background .35s,padding .35s,border-radius .35s;}
.wr:last-child{border-bottom:1px solid #252118;}
.wr.h{background:#1E1B18;padding:28px 24px;border-radius:10px;border-top-color:transparent;}
.wr .mt{max-height:0;overflow:hidden;transition:max-height .42s cubic-bezier(.16,1,.3,1),opacity .3s;opacity:0;}
.wr.h .mt{max-height:120px;opacity:1;}

.mw{overflow:hidden;white-space:nowrap;}
.mt2{display:inline-block;animation:mq 24s linear infinite;}

.mb{display:inline-flex;align-items:center;gap:10px;padding:14px 30px;border:1px solid #252118;border-radius:100px;background:transparent;color:#EAE5DA;font-family:'Jost',sans-serif;font-size:11px;letter-spacing:.14em;text-transform:uppercase;cursor:none;transition:background .25s,border-color .25s,transform .4s cubic-bezier(.16,1,.3,1);}
.mb:hover{background:#1E1B18;border-color:#7A7268;}

a{color:inherit;text-decoration:none;}
`;

const Char = ({ text, d = 0, style = {} }) => (
  <span style={{ display: 'block', ...style }}>
    {text.split('').map((c, i) => (
      <span key={i} className="cm">
        <span className="ch" style={{ animationDelay: `${d + i * 0.028}s` }}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      </span>
    ))}
  </span>
);

const Lbl = ({ children, s = {} }) => (
  <span style={{ fontFamily: "'Jost',sans-serif", fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: C.dim, ...s }}>{children}</span>
);

const Preloader = ({ count, done }) => (
  <div style={{
    position: 'fixed', inset: 0, zIndex: 9998, background: C.bg,
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    transform: done ? 'translateY(-100%)' : 'translateY(0)',
    transition: 'transform 1s cubic-bezier(.76,0,.24,1)',
  }}>
    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(80px,15vw,200px)', color: C.ink, lineHeight: 1, letterSpacing: '-.03em', fontVariantNumeric: 'tabular-nums' }}>
      {String(count).padStart(2, '0')}
    </div>
    <Lbl s={{ marginTop: 20 }}>Kandarp Kashyap · Loading</Lbl>
  </div>
);

const WorkRow = ({ job, hov, onEn, onLv }) => (
  <div className={`wr${hov ? ' h' : ''}`} onMouseEnter={onEn} onMouseLeave={onLv}>
    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: hov ? C.gold : C.rule, fontVariantNumeric: 'tabular-nums', transition: 'color .3s', paddingTop: 4 }}>{job.num}</div>
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 5, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(26px,3.5vw,46px)', color: C.ink, lineHeight: 1, letterSpacing: '-.02em' }}>{job.company}</span>
        <Lbl s={{ color: hov ? C.dim : C.rule, transition: 'color .3s' }}>{job.type}</Lbl>
      </div>
      <div style={{ display: 'flex', gap: 14, marginBottom: 10, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: C.dim }}>{job.role}</span>
        <span style={{ color: C.rule, fontSize: 10 }}>·</span>
        <span style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, color: C.rule, letterSpacing: '.06em' }}>{job.period}</span>
      </div>
      <div className="mt">
        {job.metrics.map((m, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7 }}>
            <span style={{ width: 16, height: 1, background: C.gold, flexShrink: 0 }} />
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: C.dim }}>{m}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: hov ? C.gold : C.rule, transition: 'color .3s,transform .35s', transform: hov ? 'translate(4px,-4px)' : 'translate(0,0)', alignSelf: 'center' }}>↗</div>
  </div>
);

export default function Portfolio() {
  const [phase, setPhase]     = useState('loading');
  const [count, setCount]     = useState(0);
  const [cp, setCp]           = useState({ x: -200, y: -200 });
  const [rp, setRp]           = useState({ x: -200, y: -200 });
  const [cx, setCx]           = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hov, setHov]         = useState(null);
  const raf   = useRef(null);
  const tgt   = useRef({ x: -200, y: -200 });
  const btnRef = useRef(null);

  useEffect(() => {
    const S = 14, D = 1700; let s = 0;
    const id = setInterval(() => {
      s++;
      setCount(Math.round((s / S) * 100));
      if (s >= S) {
        clearInterval(id);
        setTimeout(() => setPhase('done'), 350);
        setTimeout(() => setPhase('vis'), 1500);
      }
    }, D / S);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (phase !== 'vis') return;
    const els = document.querySelectorAll('[data-r]');
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); obs.unobserve(e.target); } }), { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [phase]);

  useEffect(() => {
    const mv = e => { tgt.current = { x: e.clientX, y: e.clientY }; setCp({ x: e.clientX, y: e.clientY }); };
    const en = e => { if (e.target.closest('a,.mb,.wr')) setCx(true); };
    const lv = e => { if (e.target.closest('a,.mb,.wr')) setCx(false); };
    const sc = () => setScrolled(window.scrollY > 40);
    window.addEventListener('mousemove', mv);
    window.addEventListener('scroll', sc);
    document.addEventListener('mouseover', en);
    document.addEventListener('mouseout', lv);
    let lx = -200, ly = -200;
    const tick = () => { lx += (tgt.current.x - lx) * .09; ly += (tgt.current.y - ly) * .09; setRp({ x: lx, y: ly }); raf.current = requestAnimationFrame(tick); };
    raf.current = requestAnimationFrame(tick);
    return () => { window.removeEventListener('mousemove', mv); window.removeEventListener('scroll', sc); document.removeEventListener('mouseover', en); document.removeEventListener('mouseout', lv); cancelAnimationFrame(raf.current); };
  }, []);

  const onMagMv = useCallback(e => {
    if (!btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * .28;
    const dy = (e.clientY - (r.top + r.height / 2)) * .28;
    btnRef.current.style.transform = `translate(${dx}px,${dy}px)`;
  }, []);
  const onMagLv = useCallback(() => { if (btnRef.current) btnRef.current.style.transform = 'translate(0,0)'; }, []);

  const nameDelay = 0.3;
  const afterDelay = nameDelay + ('Kandarp'.length + 'Kashyap'.length) * 0.028 + 0.2;

  return (
    <div style={{ background: C.bg, minHeight: '100vh', color: C.ink, cursor: 'none' }} className={cx ? 'cx' : ''}>
      <style>{CSS}</style>
      <div className="grain" />
      <div className="cur-dot" style={{ left: cp.x, top: cp.y }} />
      <div className="cur-ring" style={{ left: rp.x, top: rp.y }} />

      {phase !== 'vis' && <Preloader count={count} done={phase === 'done'} />}

      {phase === 'vis' && <>
        {/* NAV */}
        <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: 56, background: scrolled ? `${C.bg}e8` : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: scrolled ? `1px solid ${C.rule}` : 'none', transition: 'all .4s' }}>
          <Lbl>KK · 2026</Lbl>
          <div style={{ display: 'flex', gap: 32 }}>
            {['Work', 'Approach', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: C.dim, transition: 'color .2s' }}
                onMouseEnter={e => e.target.style.color = C.ink}
                onMouseLeave={e => e.target.style.color = C.dim}>{l}</a>
            ))}
          </div>
        </nav>

        <main>
          {/* ── HERO */}
          <section id="work" style={{ paddingTop: 96, minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            {/* Ghost 08 */}
            <div style={{ position: 'absolute', right: '-2vw', top: '50%', transform: 'translateY(-50%)', fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontSize: 'clamp(160px,26vw,400px)', color: 'transparent', WebkitTextStroke: `1px ${C.rule}`, lineHeight: 1, pointerEvents: 'none', userSelect: 'none', letterSpacing: '-.04em', animation: 'fi 1s cubic-bezier(.16,1,.3,1) 1.8s both' }}>08</div>

            <div style={{ padding: '0 40px', position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 48, animation: 'fi .6s ease .2s both' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4CAF7A', animation: 'blink 2s ease infinite' }} />
                <Lbl>Available for Remote Roles · Worldwide</Lbl>
              </div>

              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 300, fontStyle: 'italic', fontSize: 'clamp(62px,11vw,148px)', color: C.ink, letterSpacing: '-.025em', lineHeight: .93, marginBottom: 40 }}>
                <Char text="Kandarp" d={nameDelay} />
                <Char text="Kashyap" d={nameDelay + 'Kandarp'.length * 0.028 + 0.04} />
              </h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', animation: `fi .7s cubic-bezier(.16,1,.3,1) ${afterDelay}s both` }}>
                {['Senior Full-Stack Engineer', '8 Years Experience', 'Bengaluru, India'].map((t, i) => (
                  <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    {i > 0 && <span style={{ width: 28, height: 1, background: C.rule }} />}
                    <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: C.dim }}>{t}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Marquee */}
            <div style={{ marginTop: 80, borderTop: `1px solid ${C.rule}`, padding: '16px 0', animation: `fi .6s ease ${afterDelay + .3}s both` }}>
              <div className="mw">
                <div className="mt2">
                  {[...STACK, ...STACK, ...STACK, ...STACK].map((s, i) => (
                    <span key={i} style={{ fontFamily: "'Jost',sans-serif", fontSize: 10, letterSpacing: '.16em', textTransform: 'uppercase', color: i % 5 === 0 ? C.gold : C.dim, marginRight: 44 }}>
                      {i % 5 === 0 ? '◆ ' : ''}{s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── WORK */}
          <section style={{ padding: '40px 40px 120px' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 64 }} data-r>
                <Lbl>01 · Selected Work</Lbl>
                <div style={{ flex: 1, height: 1, background: C.rule }} />
                <Lbl s={{ color: C.rule }}>2018 — 2026</Lbl>
              </div>
              <div data-r>
                {WORK.map(j => (
                  <WorkRow key={j.num} job={j} hov={hov === j.num} onEn={() => setHov(j.num)} onLv={() => setHov(null)} />
                ))}
              </div>
            </div>
          </section>

          {/* ── APPROACH */}
          <section id="approach" style={{ padding: '0 40px 120px' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 64 }} data-r>
                <Lbl>02 · Approach</Lbl>
                <div style={{ flex: 1, height: 1, background: C.rule }} />
              </div>
              <h2 data-r style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(30px,4.5vw,56px)', color: C.ink, lineHeight: 1.1, letterSpacing: '-.02em', maxWidth: 620, marginBottom: 72 }}>
                No code until the architecture, contracts, and failure modes are on paper.
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: '48px 52px' }}>
                {PRINCIPLES.map((p, i) => (
                  <div key={p.n} data-r style={{ transitionDelay: `${i * .08}s` }}>
                    <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontWeight: 300, fontSize: 52, color: C.rule, lineHeight: 1, marginBottom: 14 }}>{p.n}</div>
                    <div style={{ borderTop: `1px solid ${C.rule}`, paddingTop: 16 }}>
                      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 19, fontWeight: 400, color: C.ink, marginBottom: 10, lineHeight: 1.2 }}>{p.t}</div>
                      <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: C.dim, lineHeight: 1.72 }}>{p.b}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── CONTACT */}
          <section id="contact" style={{ padding: '0 40px 160px' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 80 }} data-r>
                <Lbl>03 · Contact</Lbl>
                <div style={{ flex: 1, height: 1, background: C.rule }} />
              </div>
              <h2 data-r style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(48px,9vw,118px)', color: C.ink, lineHeight: .92, letterSpacing: '-.03em', marginBottom: 64 }}>
                Let's work<br />together.
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }} data-r>
                <div ref={btnRef} className="mb" onMouseMove={onMagMv} onMouseLeave={onMagLv} onClick={() => window.location.href = 'mailto:kandarpmkashyap@gmail.com'}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.gold }} />
                  kandarpmkashyap@gmail.com
                </div>
                <a className="mb" href="https://linkedin.com/in/kandarp-kashyap" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              </div>
            </div>
          </section>
        </main>

        <footer style={{ borderTop: `1px solid ${C.rule}`, padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <Lbl>Kandarp Kashyap · Senior Full-Stack Engineer</Lbl>
          <Lbl>Bengaluru, India · {new Date().getFullYear()}</Lbl>
        </footer>
      </>}
    </div>
  );
}
