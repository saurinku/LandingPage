import Link from "next/link";
import Logo from "@/components/Logo";
import TrackedLink from "@/components/TrackedLink";
import Countdown from "@/components/Countdown";
import { businesses, dataLaunchDate, mailLink, site, values, whatsappLink } from "@/lib/site";

const talkHref = whatsappLink("Hello Saurinku, I would like to know more about your services.");

const mailHref = mailLink("Enquiry from the Saurinku website");

function BusinessCard({ business }) {
  const isData = business.id === "data";

  return (
    <article className={`card card--${business.status}`}>
      <div className="card__top">
        <Logo name="symbol" className="card__mark" alt="" />
        <span className={`badge badge--${business.status}`}>{business.statusLabel}</span>
      </div>

      <h3 className="card__title">{business.name}</h3>
      <p className="card__line">{business.line}</p>
      <p className="card__text">{business.description}</p>

      <div className="card__foot">
        {isData ? (
          <div className="card__stack">
            <Countdown target={dataLaunchDate} href={business.href} linkLabel="Open platform" />
            <Link className="card-link" href={business.page}>
              See the launch page <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : business.page ? (
          <Link className="card-link" href={business.page}>
            See the page <span aria-hidden="true">→</span>
          </Link>
        ) : business.href ? (
          <TrackedLink
            className="card-link"
            href={business.href}
            target="_blank"
            rel="noreferrer"
            event="business_click"
            label={business.id}
          >
            Visit site <span aria-hidden="true">↗</span>
          </TrackedLink>
        ) : (
          <span className="card-link is-muted">Coming soon</span>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#top" aria-label="Saurinku home">
            <Logo name="symbol" className="brand__logo" />
            <span className="brand__name">Saurinku</span>
          </a>

          <nav className="nav" aria-label="Main">
            <a href="#businesses">Businesses</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <TrackedLink
            className="btn btn--primary btn--sm"
            href={talkHref}
            target="_blank"
            rel="noreferrer"
            event="whatsapp_click"
            label="header"
          >
            Talk to us
          </TrackedLink>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero__inner">
            <div className="hero__copy">
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                One group. Five businesses.
              </span>

              <h1 className="hero__title">
                Everything you need,
                <br />
                at <span className="accent">Saurinku</span> speed.
              </h1>

              <p className="hero__text">
                Saurinku is one name across many businesses. We move goods, sell data and
                airtime, and we are building for vehicles, food and property. One standard of
                service runs through all of them: fast, clear and reliable.
              </p>

              <div className="hero__actions">
                <a className="btn btn--primary" href="#businesses">
                  Explore the businesses
                </a>
                <TrackedLink
                  className="btn btn--ghost"
                  href={talkHref}
                  target="_blank"
                  rel="noreferrer"
                  event="whatsapp_click"
                  label="hero"
                >
                  Chat on WhatsApp
                </TrackedLink>
              </div>

              <ul className="hero__facts">
                <li>
                  <strong>2</strong>
                  <span>businesses open now</span>
                </li>
                <li>
                  <strong>3</strong>
                  <span>in the pipeline</span>
                </li>
                <li>
                  <strong>1</strong>
                  <span>standard of service</span>
                </li>
              </ul>
            </div>

            <div className="hero__art">
              <div className="logo-tile">
                <Logo
                  name="master"
                  className="logo-tile__logo"
                  alt="Saurinku — Your Speed"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="businesses">
          <div className="container">
            <div className="section__head">
              <span className="eyebrow">The group</span>
              <h2 className="section__title">What Saurinku is building</h2>
              <p className="section__text">
                Each business stands on its own, but all of them share one name and one
                promise of speed.
              </p>
            </div>

            <div className="cards">
              {businesses.map((business) => (
                <BusinessCard business={business} key={business.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="section section--soft" id="about">
          <div className="container about">
            <div className="about__copy">
              <span className="eyebrow">About us</span>
              <h2 className="section__title">One name. One standard.</h2>
              <p className="section__text">
                Saurinku started with logistics, and the idea was simple: keep things moving
                and keep people informed. That idea now carries into every new business we
                open, from a data platform to property.
              </p>
              <p className="section__text">
                We grow slowly and carefully. A new Saurinku business only opens when it can
                serve people the way the first one does.
              </p>
            </div>

            <ul className="values">
              {values.map((value, index) => (
                <li className="value" key={value.title}>
                  <span className="value__index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="value__title">{value.title}</h3>
                    <p className="value__text">{value.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="contact">
              <div className="contact__copy">
                <span className="eyebrow">Contact</span>
                <h2 className="section__title">We reply fast. That is the point.</h2>
                <p className="section__text">
                  Send a message about any Saurinku business. One team will point you to the
                  right place.
                </p>
              </div>

              <div className="contact__links">
                <TrackedLink
                  className="contact-card"
                  href={talkHref}
                  target="_blank"
                  rel="noreferrer"
                  event="whatsapp_click"
                  label="contact_section"
                >
                  <span className="contact-card__label">WhatsApp</span>
                  <span className="contact-card__value">Message us now</span>
                  <span className="contact-card__arrow" aria-hidden="true">
                    ↗
                  </span>
                </TrackedLink>

                <TrackedLink
                  className="contact-card"
                  href={mailHref}
                  event="email_click"
                  label="contact_section"
                >
                  <span className="contact-card__label">Email</span>
                  <span className="contact-card__value">{site.email}</span>
                  <span className="contact-card__arrow" aria-hidden="true">
                    ↗
                  </span>
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="brand">
            <Logo name="symbol" className="brand__logo" />
            <span className="brand__name">Saurinku</span>
          </div>
          <p className="site-footer__tag">Your Speed</p>
          <p className="site-footer__note">© 2026 Saurinku. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
