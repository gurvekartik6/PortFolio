import { useMemo, useState } from "react";
import Reveal from "./Reveal";

const SNIPPETS = {
  "Array total": `const numbers = [4, 8, 15, 16, 23, 42];\nconst total = numbers.reduce((sum, n) => sum + n, 0);\nconsole.log("Total:", total);`,
  "Palindrome": `const word = "level";\nconst reversed = [...word].reverse().join("");\nconsole.log(reversed === word ? "Palindrome ✓" : "Not a palindrome");`,
  "FizzBuzz": `for (let i = 1; i <= 15; i++) {\n  if (i % 15 === 0) console.log("FizzBuzz");\n  else if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}`,
};

export default function CodingLab() {
  const [selected, setSelected] = useState("Array total");
  const [code, setCode] = useState(SNIPPETS["Array total"]);
  const [output, setOutput] = useState("Click Run to execute this JavaScript in your browser.");
  const language = useMemo(() => "JavaScript", []);

  function choose(name) { setSelected(name); setCode(SNIPPETS[name]); setOutput("Ready to run."); }

  function runCode() {
    const logs = [];
    const original = console.log;
    try {
      console.log = (...args) => logs.push(args.map((x) => typeof x === "object" ? JSON.stringify(x) : String(x)).join(" "));
      // eslint-disable-next-line no-new-func
      new Function(code)();
      setOutput(logs.length ? logs.join("\n") : "✓ Code ran successfully with no console output.");
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      console.log = original;
    }
  }

  return (
    <section id="coding" className="section-shell section-tint">
      <div className="container-wide">
        <Reveal>
          <div className="section-kicker">10 · Interactive lab</div>
          <div className="section-heading-row"><div><h2 className="section-title">Code, then run it.</h2><p className="section-lead">A tiny browser playground for experimenting with the fundamentals I use every day.</p></div><span className="lab-badge">{language} · SANDBOX</span></div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="lab-shell">
            <aside className="snippet-sidebar">
              <span className="eyebrow">Examples</span>
              {Object.keys(SNIPPETS).map((name) => <button className={selected === name ? "snippet-btn active" : "snippet-btn"} key={name} onClick={() => choose(name)}>{name}<span>→</span></button>)}
              <p className="sandbox-note">Runs locally in your browser. No server, account or data upload.</p>
            </aside>
            <div className="editor-area">
              <div className="editor-toolbar"><span><i /> <i /> <i /></span><span>playground.js</span><button className="run-btn" onClick={runCode}>Run ▶</button></div>
              <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck="false" aria-label="JavaScript code editor" />
              <div className="console-output"><div className="console-title">OUTPUT</div><pre>{output}</pre></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
