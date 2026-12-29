import Behaviour from "@/components/Behaviour";
import shell from "@/content/shell";
import Ask from "./Ask";
import Factory from "./Factory";
import Field from "./Field";
import Mark from "./Mark";
import Screen from "./Screen";
import s from "./home.module.css";

const CALL = "https://calendly.com/atriina-marketing/30min";
const contents = { display: "contents" };

function People({ count, label, value }: { count: number; label: string; value: string }) {
  return (
    <div className={s.people}>
      <svg viewBox="0 0 200 100" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => (
          <circle key={i} cx={5 + (i % 20) * 10} cy={10 + Math.floor(i / 20) * 20} r="4" data-on={i < count || undefined} />
        ))}
      </svg>
      <p><strong>{value}</strong>{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: shell.css }} />
      <div className={s.home}>
        <div style={contents} dangerouslySetInnerHTML={{ __html: shell.header }} />
        <main id="main">
          <section className={`${s.band} ${s.hero}`}>
            <div className={s.heroIn}>
              <div className={s.copy}>
                <h1>Make your whole company good at AI</h1>
                <p>Atrina is an AI-native company that helps enterprises implement AI the right way.</p>
                <div className={s.actions}>
                  <a className={s.button} href={CALL} target="_blank" rel="noopener">Book a call</a>
                  <a href="#how">See how we do it</a>
                </div>
              </div>
              <Field />
            </div>
          </section>

          <section className={s.band}>
            <div className={s.in}>
              <h2>Our AI at work</h2>
              <div className={s.four}>
                <div><h3>Technology services</h3><p>At Atrina, every department uses AI workers on ERPNext.</p></div>
                <div><h3>Wealth management</h3><p>Product, engineering and support. From prompt to production.</p></div>
                <div><h3>D2C brand</h3><p>Runs on our agent factory.</p></div>
                <div><h3>Utensil manufacturing</h3><p>Rolling out now, on ERPNext.</p></div>
              </div>
              <p className={s.names}>Enterprise software we built for <b>Marico</b>, <b>Aditya Birla Group</b>, <b>Zydus</b>, <b>Hector Beverages</b> and <b>Choice International</b>. <a href="/results-consumer-goods">Read the sales case</a></p>
            </div>
          </section>

          <section className={`${s.band} ${s.tint}`}>
            <div className={s.in}>
              <h2>Tools are easy to buy. Changing how work gets done is harder</h2>
              <div className={s.gap}>
                <People count={80} value="80%" label="said AI improved individual productivity" />
                <People count={37} value="37%" label="saw at least some effect on company profit" />
              </div>
              <p className={s.small}>Share of people in McKinsey’s 2026 survey. <a href="/results#benchmarks">See the research</a></p>
              <ul className={s.pledges} aria-label="How we work on this gap">
                <li>We begin with the work</li><li>We know wealth management</li><li>We test before you rely on it</li><li>We hand it over</li>
              </ul>
            </div>
          </section>

          <section className={`${s.band} ${s.ink}`}>
            <div className={s.in}>
              <h2>A tax product estimated at six months launched in one and a half</h2>
              <div className={s.months}>
                <p style={{ width: "100%" }}><strong>6 months</strong><span>Our estimate without AI</span></p>
                <p data-actual><strong>1.5 months</strong><span>Actual</span></p>
              </div>
              <div className={s.split}>
                <p>One of our first AI projects, for a wealth management company in India. The figures are our own, and people made every decision with financial risk.</p>
                <div className={s.actions}><a href="/results-wealth-management">Read the case</a><a href="/results">See all results</a></div>
              </div>
            </div>
          </section>

          <section id="how" className={s.band}>
            <div className={s.in}>
              <div className={s.split}>
                <h2>First, we link what your company already knows</h2>
                <p>We call it shared context. Ask once, and get one answer with its sources. Switch it off to see how the same question goes today.</p>
              </div>
              <Ask />
              <ul className={s.four}>
                <li><h3>Connect</h3><p>Your systems, kept current</p></li>
                <li><h3>Link</h3><p>One record, with its history</p></li>
                <li><h3>Protect</h3><p>By role, masked and logged</p></li>
                <li><h3>Serve</h3><p>Any AI assistant or app</p></li>
              </ul>
              <p className={s.small}>Sample records.</p>
            </div>
          </section>

          <section id="factory" className={`${s.band} ${s.tint}`}>
            <div className={s.in}>
              <div className={s.split}>
                <h2>Then we build one shared AI worker for each kind of job</h2>
                <p>We call it an agent factory. It already works in finance, HR and engineering.</p>
              </div>
              <Factory />
              <p className={s.small}>Shown with sample data. Your people approve the work that carries risk. <a href="/how-it-works#factory">See inside a factory</a></p>
            </div>
          </section>

          <section id="departments" className={`${s.band} ${s.cyan}`}>
            <div className={`${s.in} ${s.statement}`}>
              <div>
                <h2>What your best people know, every department can use</h2>
                <p>The internet gave everyone connection. AI gives everyone intelligence.</p>
                <a className={s.button} href="/departments">See all eleven departments</a>
              </div>
              <Mark className={s.giant} />
            </div>
          </section>

          <section id="screen" className={`${s.band} ${s.cobalt}`}>
            <div className={`${s.in} ${s.askNow}`}>
              <div>
                <h2>Your people just ask</h2>
                <p>One screen over the systems you already have. Say what you need, and see what each agent is doing.</p>
                <p className={s.small}>Example screen with sample data. Results open in the voice, video and slide tools you choose.</p>
              </div>
              <Screen />
            </div>
          </section>

          <section id="start" className={s.band}>
            <div className={s.in}>
              <h2>Start with five days in one department</h2>
              <ol className={s.plan}>
                <li><i style={{ width: "3%" }} /><h3>5 days</h3><div><b>AI assessment</b><p>A ranked list of what to build first, and why.</p></div></li>
                <li><i style={{ width: "17.9%" }} /><h3>30 days</h3><div><b>AI analyst</b><p>Answers one team’s questions from your own data, with sources.</p></div></li>
                <li><i style={{ width: "100%" }} /><h3>24 weeks</h3><div><b>Department program</b><p>A typical plan: shared context, agent factories, training and handover. Proof by week 2, live factories by week 12.</p></div></li>
              </ol>
              <p className={s.small}>Bars are drawn to scale. <a href="/working-together">See the full plan</a></p>
            </div>
          </section>

          <section id="contact" className={`${s.band} ${s.violet}`}>
            <div className={s.in}>
              <h2 className={s.end}>Bring us one goal that keeps slipping</h2>
              <div className={s.split}>
                <p>We will tell you whether AI can move it.</p>
                <div className={s.actions}>
                  <a className={s.button} href={CALL} target="_blank" rel="noopener">Book a 30-minute call</a>
                  <span>or write to <a href="mailto:sales@atriina.com">sales@atriina.com</a></span>
                </div>
              </div>
            </div>
          </section>
        </main>
        <div style={contents} dangerouslySetInnerHTML={{ __html: shell.footer }} />
      </div>
      <Behaviour scripts={shell.scripts} />
    </>
  );
}
