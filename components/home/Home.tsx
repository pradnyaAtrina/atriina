import Behaviour from "@/components/Behaviour";
import Motion from "@/components/Motion";
import shell from "@/content/shell";
import Ask from "./Ask";
import Factory from "./Factory";
import Field from "./Field";
import Screen from "./Screen";
import Stage from "./Stage";
import s from "./home.module.css";

const CALL = "https://calendly.com/atriina-marketing/30min";
const contents = { display: "contents" };

const customers = [
  ["Technology services", "At Atrina, every department uses AI workers on ERPNext."],
  ["Wealth management", "Product, engineering and support. From prompt to production."],
  ["D2C brand", "Runs on our agent factory."],
  ["Utensil manufacturing", "Rolling out now, on ERPNext."],
];

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: shell.css }} />
      <div className={s.home}>
        <div style={contents} dangerouslySetInnerHTML={{ __html: shell.header }} />
        <main id="main">
          <section data-scene="hero" className={`${s.band} ${s.cobalt} ${s.full}`}>
            <div className={s.pair}>
              <div className={s.copy}>
                <h1>Make your whole company good at AI</h1>
                <p>Atrina is an AI-native company that helps enterprises implement AI the right way.</p>
                <div className={s.actions}>
                  <a className={s.button} href={CALL} target="_blank" rel="noopener">Book a call</a>
                  <a href="#how">See how we do it</a>
                </div>
              </div>
              <div className={s.stage} data-stage />
            </div>
          </section>

          <section id="departments" data-scene="departments" className={`${s.band} ${s.cyan} ${s.full}`}>
            <div className={s.pair}>
              <div className={s.copy}>
                <h2>What your best people know, every department can use</h2>
                <p>The internet gave everyone connection. AI gives everyone intelligence.</p>
                <a className={s.button} href="/departments">See all eleven departments</a>
              </div>
              <Field />
            </div>
          </section>

          <section data-scene="work" className={`${s.band} ${s.full}`}>
            <div className={s.in}>
              <h2>Our AI at work</h2>
              <div className={s.four} data-stage>
                {customers.map(([name, text]) => <div key={name}><i className={s.rule} data-slot /><h3>{name}</h3><p>{text}</p></div>)}
              </div>
              <p className={s.names}>Enterprise software we built for <b>Marico</b>, <b>Aditya Birla Group</b>, <b>Zydus</b>, <b>Hector Beverages</b> and <b>Choice International</b>. <a href="/results-consumer-goods">Read the sales case</a></p>
            </div>
          </section>

          <section data-scene="gap" data-pin className={`${s.tint} ${s.pin}`}>
            <div className={`${s.band} ${s.hold}`}>
              <div className={s.pair}>
                <div className={s.copy}>
                  <h2>Tools are easy to buy. Changing how work gets done is harder</h2>
                  <p className={s.stat}><strong>80%</strong>said AI improved individual productivity</p>
                  <p className={s.stat} data-second><strong>37%</strong>saw at least some effect on company profit</p>
                  <p className={s.small}>Share of people in McKinsey’s 2026 survey. <a href="/results#benchmarks">See the research</a></p>
                </div>
                <div className={s.stage} data-stage />
              </div>
            </div>
          </section>

          <section data-scene="tax" data-pin className={`${s.ink} ${s.pin}`}>
            <div className={`${s.band} ${s.hold}`}>
              <div className={s.in}>
                <h2>A tax product estimated at six months launched in one and a half</h2>
                <div className={s.months} data-stage>
                  <p><strong>6 months</strong> Our estimate without AI</p><i data-slot />
                  <p><strong>1.5 months</strong> Actual</p><i data-slot />
                </div>
                <div className={s.split}>
                  <p>One of our first AI projects, for a wealth management company in India. The figures are our own, and people made every decision with financial risk.</p>
                  <div className={s.actions}><a href="/results-wealth-management">Read the case</a><a href="/results">See all results</a></div>
                </div>
              </div>
            </div>
          </section>

          <section id="how" data-scene="context" data-pin className={s.pin}>
            <div className={`${s.band} ${s.hold}`}>
              <div className={s.pair}>
                <div className={s.copy}>
                  <h2>First, we link what your company already knows</h2>
                  <p>We call it shared context. Ask once, and get one answer with its sources.</p>
                  <ul className={s.steps}>
                    <li><b>Connect</b>Your systems, kept current</li>
                    <li><b>Link</b>One record, with its history</li>
                    <li><b>Protect</b>By role, masked and logged</li>
                    <li><b>Serve</b>Any AI assistant or app</li>
                  </ul>
                </div>
                <div className={s.stage} data-stage />
              </div>
            </div>
          </section>

          <section data-scene="ask" className={`${s.band} ${s.full}`}>
            <div className={s.in}>
              <Ask />
              <p className={s.small}>Sample records. Switch shared context off to see how the same question goes today.</p>
            </div>
          </section>

          <section id="factory" data-scene="factory" className={`${s.band} ${s.tint} ${s.full}`}>
            <div className={s.in}>
              <div className={s.split}>
                <h2>Then we build one shared AI worker for each kind of job</h2>
                <p>We call it an agent factory. It already works in finance, HR and engineering.</p>
              </div>
              <Factory />
              <p className={s.small}>Shown with sample data. Your people approve the work that carries risk. <a href="/how-it-works#factory">See inside a factory</a></p>
            </div>
          </section>

          <section id="screen" data-scene="screen" className={`${s.band} ${s.cobalt} ${s.full}`}>
            <div className={`${s.in} ${s.askNow}`}>
              <div>
                <h2>Your people just ask</h2>
                <p>One screen over the systems you already have. Say what you need, and see what each agent is doing.</p>
                <p className={s.small}>Example screen with sample data. Results open in the voice, video and slide tools you choose.</p>
              </div>
              <Screen />
            </div>
          </section>

          <section id="start" data-scene="plan" className={`${s.band} ${s.full}`}>
            <div className={s.in}>
              <h2>Start with five days in one department</h2>
              <ol className={s.plan} data-stage>
                <li><i data-slot style={{ width: "3%" }} /><h3>5 days</h3><div><b>AI assessment</b><p>A ranked list of what to build first, and why.</p></div></li>
                <li><i data-slot style={{ width: "17.9%" }} /><h3>30 days</h3><div><b>AI analyst</b><p>Answers one team’s questions from your own data, with sources.</p></div></li>
                <li><i data-slot style={{ width: "100%" }} /><h3>24 weeks</h3><div><b>Department program</b><p>A typical plan: shared context, agent factories, training and handover. Proof by week 2, live factories by week 12.</p></div></li>
              </ol>
              <p className={s.small}>Bars are drawn to scale. <a href="/working-together">See the full plan</a></p>
            </div>
          </section>

          <section id="contact" data-scene="contact" className={`${s.band} ${s.violet} ${s.full}`}>
            <div className={s.pair}>
              <div className={s.copy}>
                <h2 className={s.end}>Bring us one goal that keeps slipping</h2>
                <p>We will tell you whether AI can move it.</p>
                <div className={s.actions}>
                  <a className={s.button} data-hold href={CALL} target="_blank" rel="noopener">Book a 30-minute call</a>
                  <span>or write to <a href="mailto:sales@atriina.com">sales@atriina.com</a></span>
                </div>
              </div>
              <div className={s.stage} data-stage />
            </div>
          </section>
        </main>
        <div className={s.foot} dangerouslySetInnerHTML={{ __html: shell.footer }} />
        <Stage />
      </div>
      <Behaviour scripts={shell.scripts} />
      <Motion />
    </>
  );
}
