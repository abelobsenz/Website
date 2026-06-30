// Contact — form with name/email/message posting to Web3Forms.

const WEB3FORMS_ACCESS_KEY = "514f048c-0a1e-4de1-b141-66cae0fe35e1";

function Contact() {
  const [state, setState] = React.useState({ name: "", email: "", message: "" });
  const [status, setStatus] = React.useState("idle");
  const [errMsg, setErrMsg] = React.useState("");
  const statusRef = React.useRef(null);
  const update = (k) => (e) => setState(s => ({ ...s, [k]: e.target.value }));

  React.useEffect(() => {
    if ((status === "success" || status === "error") && statusRef.current) {
      statusRef.current.focus();
    }
  }, [status]);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrMsg("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New contact form submission — STEMbyAbe",
          from_name: state.name,
          name: state.name,
          email: state.email,
          message: state.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("success");
        setState({ name: "", email: "", message: "" });
        return;
      }
      throw new Error(data.message || `Send failed (${res.status}).`);
    } catch (err) {
      setStatus("error");
      setErrMsg(err.message || "Something went wrong. Email me directly at aelobsenz@gmail.com.");
    }
  };

  return (
    <section className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="two-col">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading" style={{ fontFamily:"var(--font-display)",fontWeight:700,fontSize:"var(--fs-h2)",margin:"var(--space-2) 0 var(--space-4)",letterSpacing:"-.015em",lineHeight:1.15,textWrap:"balance" }}>
              Ask me anything — or propose something.
            </h2>
            <p style={{color:"var(--fg-muted)",maxWidth:"40ch",margin:"0 0 var(--space-5)"}}>
              Tutoring, a Python tool, a research question you're noodling on — I read every note. Usually reply within a day or two.
            </p>
            <p style={{fontFamily:"var(--font-mono)",fontSize:".85rem",color:"var(--fg-subtle)",margin:0}}>
              Or, direct:&nbsp;
              <a href="mailto:aelobsenz@gmail.com">aelobsenz@gmail.com</a>
            </p>
          </div>
          <form className="form" onSubmit={submit} noValidate={false} aria-describedby="form-status">
            <div>
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" className="field" value={state.name} onChange={update("name")} placeholder="Your name" autoComplete="name" required />
            </div>
            <div>
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" className="field" type="email" value={state.email} onChange={update("email")} placeholder="you@example.com" autoComplete="email" required />
            </div>
            <div>
              <label htmlFor="f-message">Message</label>
              <textarea id="f-message" name="message" className="field" value={state.message} onChange={update("message")} placeholder="Tell me what you're curious about, or what you need help with." required />
            </div>
            <button className="btn btn-ink" type="submit" disabled={status === "sending"} style={{ justifySelf: "start" }}>
              {status === "sending" ? "Sending…"
                : status === "success" ? "Sent — thank you ✓"
                : <>Send message <span className="arrow" aria-hidden="true">→</span></>}
            </button>
            <p id="form-status" ref={statusRef} tabIndex={-1} role="status" aria-live="polite"
               className={`form-status ${status === "error" ? "err" : status === "success" ? "ok" : ""}`}>
              {status === "error" && errMsg}
              {status === "success" && "Your message was sent. I'll reply within a day or two."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Contact });
