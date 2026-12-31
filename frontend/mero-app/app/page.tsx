import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Pick your ride",
    description: "From quick city trips to open-road weekends, find the right fit.",
  },
  {
    number: "02",
    title: "Choose your dates",
    description: "See clear pricing and availability before you make a plan.",
  },
  {
    number: "03",
    title: "Get out there",
    description: "Book in a few taps and enjoy the freedom of your own route.",
  },
];

export default function Home() {
  return (
    <main className="home-page">
      <header className="site-header">
        <Link aria-label="MeroRide home" className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            m
          </span>
          <span>meroride</span>
        </Link>
        <nav aria-label="Main navigation" className="header-nav">
          <a href="#how-it-works">How it works</a>
          <Link className="header-login" href="/login">
            Log in
          </Link>
          <Link className="button button-small" href="/register">
            Get started <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            YOUR NEXT ADVENTURE STARTS HERE
          </div>
          <h1>
            The road is
            <br />
            <span>yours to take.</span>
          </h1>
          <p>
            Find a car or bike that fits your plans. Easy booking, honest
            pricing, and more room for the good stuff.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/register">
              Find your ride <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/login">
              Already a member? <span>Log in</span>
            </Link>
          </div>
          <div className="social-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>R</span>
              <span>A</span>
              <span>S</span>
              <span>+</span>
            </div>
            <p>
              <strong>Good trips start here.</strong>
              <br />
              Made for wherever you&apos;re headed.
            </p>
          </div>
        </div>

        <div className="hero-art" aria-label="Illustration of a car ready for a trip" role="img">
          <div className="art-sun" />
          <div className="art-tag">
            <span className="art-tag-icon" aria-hidden="true">
              ✦
            </span>
            <span>
              <strong>Your plans, your pace</strong>
              <small>Make a day of it</small>
            </span>
          </div>
          <svg
            aria-hidden="true"
            className="hero-car"
            fill="none"
            viewBox="0 0 640 330"
          >
            <path
              d="M92 219.5c0-16.6 11.6-30.9 27.8-34.4l40.8-8.8 49.6-74.7c9.2-13.9 24.9-22.2 41.6-22.2h151.8c16.2 0 31.7 7.9 41.1 21.1l54 75.6 35.8 9.3c16.1 4.2 27.3 18.7 27.3 35.3v31.5H92v-32.7Z"
              fill="#f3a568"
              stroke="#183e36"
              strokeWidth="8"
            />
            <path
              d="m222 101.5-46.1 69.3h125.8V88h-49.1c-12.3 0-23.8 5-30.6 13.5ZM326 88v82.8h145.3l-47.6-66.7A38.6 38.6 0 0 0 392.2 88H326Z"
              fill="#d0e4d8"
              stroke="#183e36"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <path
              d="M93 216h33m423 0h36m-492-23 27-9m432 0 31 8"
              stroke="#183e36"
              strokeLinecap="round"
              strokeWidth="8"
            />
            <path
              d="M187 248a42 42 0 1 0 84 0 42 42 0 0 0-84 0Zm260 0a42 42 0 1 0 84 0 42 42 0 0 0-84 0Z"
              fill="#183e36"
            />
            <path
              d="M209 248a20 20 0 1 0 40 0 20 20 0 0 0-40 0Zm260 0a20 20 0 1 0 40 0 20 20 0 0 0-40 0Z"
              fill="#f7f5ef"
            />
            <path
              d="M46 288h548"
              stroke="#183e36"
              strokeDasharray="3 14"
              strokeLinecap="round"
              strokeWidth="5"
              opacity=".35"
            />
          </svg>
          <div className="art-location">
            <span aria-hidden="true">⌖</span> Wherever you want to go
          </div>
          <div className="art-caption">
            <span>01 / 03</span>
            <span className="caption-line" />
            <span>Find a little freedom</span>
          </div>
        </div>
      </section>

      <section aria-label="MeroRide benefits" className="benefit-strip">
        <div>
          <span className="benefit-icon" aria-hidden="true">✳</span>
          <span>
            <strong>Flexible rides</strong>
            <small>Cars and bikes for every kind of day</small>
          </span>
        </div>
        <div>
          <span className="benefit-icon" aria-hidden="true">⌁</span>
          <span>
            <strong>Simple booking</strong>
            <small>Get from browsing to booked, faster</small>
          </span>
        </div>
        <div>
          <span className="benefit-icon" aria-hidden="true">♡</span>
          <span>
            <strong>Made for you</strong>
            <small>A better way to get where you&apos;re going</small>
          </span>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">NO BIG PLANS REQUIRED</span>
          <h2>Three steps. Then, go.</h2>
        </div>
        <div className="steps-grid">
          {benefits.map((benefit) => (
            <article className="step-card" key={benefit.number}>
              <span>{benefit.number}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
        <div className="bottom-cta">
          <p>
            A quick escape or the long way around —
            <strong> your ride is waiting.</strong>
          </p>
          <Link className="button button-light" href="/register">
            Let&apos;s go <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <Link aria-label="MeroRide home" className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">m</span>
          <span>meroride</span>
        </Link>
        <p>More ways to get out there.</p>
        <span>© 2026 MeroRide</span>
      </footer>
    </main>
  );
}
