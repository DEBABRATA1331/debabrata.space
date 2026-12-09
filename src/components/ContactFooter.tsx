import { CONTACT_CONFIG } from '../data/portfolio';

export function ContactFooter() {
  const links: { label: string; href: string; external?: boolean }[] = [];

  if (CONTACT_CONFIG.email) {
    links.push({
      label: CONTACT_CONFIG.email,
      href: `mailto:${CONTACT_CONFIG.email}`,
    });
  }
  if (CONTACT_CONFIG.linkedin) {
    links.push({
      label: 'LinkedIn',
      href: CONTACT_CONFIG.linkedin,
      external: true,
    });
  }
  if (CONTACT_CONFIG.instagram) {
    links.push({
      label: 'Instagram',
      href: CONTACT_CONFIG.instagram,
      external: true,
    });
  }
  if (CONTACT_CONFIG.github) {
    links.push({
      label: 'GitHub',
      href: CONTACT_CONFIG.github,
      external: true,
    });
  }
  if (CONTACT_CONFIG.resume) {
    links.push({
      label: 'Résumé',
      href: CONTACT_CONFIG.resume,
      external: true,
    });
  }

  return (
    <>
      <section className="band" id="contact">
        <div className="wrap">
          <div className="ct">
            <div>
              <h2>Let’s build something fun.</h2>
              <div className="cl" id="cl">
                {links.length > 0 ? (
                  links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  ))
                ) : (
                  <span>Find me on LinkedIn: Debabrata Sahoo</span>
                )}
              </div>
            </div>
            <img
              src="/me-street.webp"
              alt="Illustration of Debabrata Sahoo leaning on a street sign pole in warm sunlight"
              width={1200}
              height={800}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <footer>
        <span>2026 © Debabrata Sahoo</span>
        <nav>
          <a href="#works">Works</a>
          <a href="#builds">Builds</a>
          <a href="#about">About</a>
          <a href="#path">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>
    </>
  );
}
