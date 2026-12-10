import Link from "next/link";
import Logo from "@/components/Logo";
import TrackedLink from "@/components/TrackedLink";
import {
  businesses,
  logisticsServices,
  logisticsSteps,
  mailLink,
  quoteMessage,
  site,
  whatsappLink,
} from "@/lib/site";

const logistics = businesses.find((business) => business.id === "logistics");

const quoteHref = whatsappLink(quoteMessage);

const mailHref = mailLink("Saurinku Logistics price request");

export const metadata = {
  title: "Saurinku Logistics — movement, on time",
  description:
    "Saurinku Logistics handles pickup, haulage and last-mile delivery for people and businesses. Send the details on WhatsApp and get one clear price.",
};

export default function LogisticsPage() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="container site-header__inner">
          <Link className="brand" href="/" aria-label="Saurinku home">
            <Logo name="symbol" className="brand__logo" />
            <span className="brand__name">Saurinku</span>
          </Link>

          <nav className="nav" aria-label="Main">
            <Link href="/">All businesses</Link>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>

          <TrackedLink
            className="btn btn--primary btn--sm"
            href={quoteHref}
            target="_blank"
            rel="noreferrer"
            event="whatsapp_click"
            label="logistics_header"
          >
            Get a price
          </TrackedLink>
        </div>
      </header>

      <main>
        <section className="launch">
          <div className="container launch__inner">
            <div className="launch__copy">
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                {logistics.statusLabel}
              </span>

              <h1 className="hero__title">
                Goods that move, and arrive <span className="accent">on time</span>.
              </h1>

              <p className="hero__text">
                Saurinku Logistics moves what your day depends on: parcels, stock and full
                loads. You send the details, we send one clear price, and then we move.
              </p>

              <div className="hero__actions">
                <TrackedLink
                  className="btn btn--primary"
                  href={quoteHref}
                  target="_blank"
                  rel="noreferrer"
                  event="whatsapp_click"
                  label="logistics_hero"
                >
                  Get a price on WhatsApp
                </TrackedLink>
                <a className="btn btn--ghost" href="#services">
                  See what we move
                </a>
              </div>

              <p className="launch__note">
                Prices depend on distance, size and timing. Send the details and we reply with
                one price before the goods move.
              </p>
            </div>

            <div className="hero__art">
              <div className="logo-tile">
                <Logo name="logistics" className="launch__logo" alt="Saurinku Logistics" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--soft" id="services">
          <div className="container">
            <div className="section__head">
              <span className="eyebrow">Services</span>
              <h2 className="section__title">What we move</h2>
              <p className="section__text">
                One team handles the whole trip, from the first call to the moment the goods
                reach the door.
              </p>
            </div>

            <ul className="launch__list">
              {logisticsServices.map((service, index) => (
                <li className="launch__item" key={service.title}>
                  <span className="value__index">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="value__title">{service.title}</h3>
                  <p className="value__text">{service.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="about">
              <div className="about__copy">
                <span className="eyebrow">How it works</span>
                <h2 className="section__title">Three steps, no guesswork.</h2>
                <p className="section__text">
                  You do not need an account or a long form. A short message starts the move.
                </p>
              </div>

              <ul className="values">
                {logisticsSteps.map((step, index) => (
                  <li className="value" key={step.title}>
                    <span className="value__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="value__title">{step.title}</h3>
                      <p className="value__text">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--soft" id="contact">
          <div className="container">
            <div className="contact">
              <div className="contact__copy">
                <span className="eyebrow">Contact</span>
                <h2 className="section__title">Tell us what needs to move.</h2>
                <p className="section__text">
                  Send the item, the pickup point, the delivery point and the time. We reply
                  with a price.
                </p>
              </div>

              <div className="contact__links">
                <TrackedLink
                  className="contact-card"
                  href={quoteHref}
                  target="_blank"
                  rel="noreferrer"
                  event="whatsapp_click"
                  label="logistics_contact"
                >
                  <span className="contact-card__label">WhatsApp</span>
                  <span className="contact-card__value">Ask for a price</span>
                  <span className="contact-card__arrow" aria-hidden="true">
                    ↗
                  </span>
                </TrackedLink>

                <TrackedLink
                  className="contact-card"
                  href={mailHref}
                  event="email_click"
                  label="logistics_contact"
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
          <Link className="brand" href="/">
            <Logo name="symbol" className="brand__logo" />
            <span className="brand__name">Saurinku</span>
          </Link>
          <p className="site-footer__tag">Saurinku Logistics</p>
          <p className="site-footer__note">© 2026 Saurinku. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
