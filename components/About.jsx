// About — long-form intro in Abe's voice.

function About() {
  return (
    <section className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="two-col about-grid">
          <div className="about-head">
            <p className="eyebrow">About me</p>
            <h2 id="about-heading" className="about-title">
              I'm fascinated by science, math, and technology.
            </h2>
            <div className="about-setbuilder">Σ things ∈ &#123;ME&#125;:</div>
          </div>
          <div className="prose">
            <p>I'm a <strong>Jack Byrne Scholar at Dartmouth College</strong>, intending to study mathematics and computer science.</p>
            <p>It's hard to pin down exactly when I started loving these topics, but I can certainly say that the astronomy documentaries I watched from a young age contributed enormously to my interests. I began getting passionate about <strong>research</strong> into STEM my early sophomore year of high school, when I lined up an internship at a USC lab conducting Alzheimer's research — the first of several "pet" projects, most of which are written up on this site.</p>
            <p>As soon as I arrived at Dartmouth I started working on research into <strong>Generalized Lattice Point Visibility</strong>, which is where most of my current mathematical attention lives. Outside the library and the lab I'm on the <strong>Dartmouth Powerlifting team</strong>.</p>
            <p>I've delved into math proofs, computer science, and more in the pursuit of meaningfully investigating my passions and sharing my findings. I thank <strong>YOU</strong> for being willing to come along for the ride.</p>
            <h3>I hope you learn something.</h3>
            <p>Please feel free to <a href="#contact" onClick={(e)=>{e.preventDefault(); window.dispatchEvent(new CustomEvent("sba:navigate", { detail: "contact" }));}}>contact me</a> to inquire about anything.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { About });
