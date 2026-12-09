import { ABOUT_STATS } from '../data/portfolio';

export function AboutSection() {
  return (
    <section className="band" id="about">
      <div className="wrap ab">
        <div>
          <h2>
            Engineer by training, <span>operator</span> by habit.
          </h2>
          <p>
            I studied Electronics &amp; Telecommunication at VSSUT Burla and data
            science at IIT Madras, then went straight into building products. At
            Crazinos, the STEM toy and app brand behind the Crazy XYZ YouTube
            channel, I run business operations, lead a team of ten interns
            across tech, content, games and apps, and keep external tech teams
            moving.
          </p>
          <p>
            Before that I was Product Developer and R&amp;D Manager at PBL
            Venture, and a Digital &amp; Automation intern at Siemens Healthineers
            R&amp;D in Bengaluru.
          </p>
          <p>
            I’m a vibe coder and a jugadu at heart. I don’t wait for the perfect
            setup: I find the quickest working path, build it, test it with real
            people and keep sharpening it. That’s how RAGE Beat the Wall, IPL
            Auction Live, CrazyBlock, Upmark Curve and a set of NCERT virtual
            labs went from late-night ideas to live links.
          </p>
        </div>

        <div className="side-r">
          <img
            className="pt"
            src="/me-portrait.webp"
            alt="Portrait of Debabrata Sahoo in sunglasses against a glowing sun"
            width={731}
            height={800}
            loading="lazy"
          />
          <div className="stats">
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
