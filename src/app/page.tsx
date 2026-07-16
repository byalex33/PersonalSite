import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="page hero" aria-labelledby="home-title">
      <p className="eyebrow">Full-stack developer · United Kingdom</p>
      <h1 id="home-title">
        hello, I&apos;m Alex <span aria-hidden="true">👋</span>
      </h1>

      <p className="lead">
        I build thoughtful, reliable digital products with a focus on straightforward experiences and maintainable code.
      </p>

      <p>
        My day-to-day work centres on <span className="highlight">React</span> and{' '}
        <span className="highlight">Node.js</span>, alongside websites and the occasional piece of systems administration.
      </p>

      <p>
        Away from the keyboard, I&apos;m usually watching <span className="f1">Formula 1</span> or exploring my interest in{' '}
        <span className="aviation">aviation</span>.
      </p>

      <p className="cta-copy">
        Have something interesting in mind? <Link href="/contact">Let&apos;s talk</Link>.
      </p>

      <ul className="social-links" aria-label="Alex elsewhere">
        <li><a href="https://github.com/developedbyalex">GitHub</a></li>
        <li><a href="https://open.spotify.com/user/0iwwnhpesbxx35h07buugkfvr" className="spotify">Spotify</a></li>
      </ul>
    </section>
  );
}
