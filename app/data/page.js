import Link from "next/link";
import Countdown from "@/components/Countdown";
import Logo from "@/components/Logo";
import TrackedLink from "@/components/TrackedLink";
import {
  businesses,
  dataFeatures,
  dataLaunchDate,
  mailLink,
  site,
  whatsappGroupLink,
} from "@/lib/site";

const data = businesses.find((business) => business.id === "data");

// Uses the WhatsApp group invite from lib/site.js. Until you add one, this is a
// private chat that asks us to add the person to the group.
const groupHref = whatsappGroupLink(
  "Hello Saurinku, please add me to the Saurinku Data WhatsApp group."
);

const mailHref = mailLink("Saurinku Data launch list");

export const metadata = {
  title: "Saurinku Data — launching 19 Dec 2026",
  description:
    "Saurinku Data opens on 19 December 2026: airtime, mobile data, bills and wallet services in one fast platform.",
};

export default function DataLaunchPage() {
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
            <Link href="/#contact">Contact</Link>
          </nav>

          <TrackedLink
            className="btn btn--primary btn--sm"
            href={groupHref}
            target="_blank"
            rel="noreferrer"
            event="group_click"
            label="data_header"
          >
            Join the group
          </TrackedLink>
        </div>
      </header>

      <main>
        <section className="launch">
          <div className="container launch__inner">
            <div className="launch__copy">
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Opening 19 December 2026
              </span>

              <h1 className="hero__title">
                Airtime, data and bills. In <span className="accent">seconds</span>.
              </h1>

              <p className="hero__text">
                Saurinku Data puts airtime, mobile data, bills and wallet services in one
                place. Clear prices before you pay, and a record of every top-up.
              </p>

              <div className="launch__countdown">
                <p className="launch__countdown-label">Time until the doors open</p>
                <Countdown
                  target={dataLaunchDate}
                  href={data.href}
                  linkLabel="Open the platform"
                />
              </div>

              <div className="hero__actions">
                <TrackedLink
                  className="btn btn--primary"
                  href={groupHref}
                  target="_blank"
                  rel="noreferrer"
                  event="group_click"
                  label="data_hero"
                >
                  Join the WhatsApp group
                </TrackedLink>
                <Link className="btn btn--ghost" href="/">
                  See all businesses
                </Link>
              </div>

              <p className="launch__note">
                The launch list is now a WhatsApp group. Join it and you get the opening
                message on 19 December. No spam.
              </p>
            </div>

            <div className="hero__art">
              <div className="logo-tile">
                <Logo name="data" className="launch__logo" alt="Saurinku Data" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--soft">
          <div className="container">
            <div className="section__head">
              <span className="eyebrow">Day one</span>
              <h2 className="section__title">What you can do on the first day</h2>
              <p className="section__text">
                These are the services we are building now. We will confirm the full list
                before launch.
              </p>
            </div>

            <ul className="launch__list">
              {dataFeatures.map((feature, index) => (
                <li className="launch__item" key={feature.title}>
                  <span className="value__index">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="value__title">{feature.title}</h3>
                  <p className="value__text">{feature.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="contact">
              <div className="contact__copy">
                <span className="eyebrow">Launch list</span>
                <h2 className="section__title">Be first to know.</h2>
                <p className="section__text">
                  Send one message now. We write back on 19 December 2026, the moment the
                  platform opens.
                </p>
              </div>

              <div className="contact__links">
                <TrackedLink
                  className="contact-card"
                  href={groupHref}
                  target="_blank"
                  rel="noreferrer"
                  event="group_click"
                  label="data_footer"
                >
                  <span className="contact-card__label">WhatsApp group</span>
                  <span className="contact-card__value">Join the launch group</span>
                  <span className="contact-card__arrow" aria-hidden="true">
                    ↗
                  </span>
                </TrackedLink>

                <TrackedLink
                  className="contact-card"
                  href={mailHref}
                  event="email_click"
                  label="data_footer"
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
          <p className="site-footer__tag">Saurinku Data</p>
          <p className="site-footer__note">© 2026 Saurinku. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
