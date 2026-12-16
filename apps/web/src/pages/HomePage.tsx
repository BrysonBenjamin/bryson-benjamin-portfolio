import { ArrowRight, CalendarDays, Code, Database, ExternalLink, FileText, GitBranch, GraduationCap, UtensilsCrossed } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router-dom";
import { BeforeAfter } from "../components/landing/BeforeAfter";
import { HeroThread } from "../components/landing/HeroThread";
import { PackagePreview, ProcessPreview } from "../components/landing/Previews";
import { TransitMap } from "../components/landing/TransitMap";
import {
  about, audiences, beforeAfter, contact, cookshare, hero, ienroll, ownership, packages, packagesIntro,
  processIntro, processSteps, proofPoints, showPricing, testimonials, work
} from "../content/consulting";
import { consultationEmail, consultationHref } from "../content/contact";
import { privatePagesEnabled } from "../config/privatePages";
import cookshareMarketplace from "../assets/cookshare-marketplace.jpg";
import brysonHeadshot from "../assets/bryson-headshot.jpg";
import ienrollAdmin from "../assets/ienroll-admin.jpg";
import ienrollPrograms from "../assets/ienroll-programs.jpg";
import ienrollStaff from "../assets/ienroll-staff.jpg";

const linkedInUrl = "https://www.linkedin.com/in/bryson-benjamin-41677a21b/";

function SectionHead({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: string; id?: string }) {
  return (
    <div className="lp-head">
      <div className="lp-head__title">
        <p className="lp-eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {intro ? <p className="lp-head__intro">{intro}</p> : null}
    </div>
  );
}

function BrowserShot({ src, alt, address, caption, ratio, width, height }: { src: string; alt: string; address: string; caption: string; ratio: string; width: number; height: number }) {
  return (
    <figure className="lp-shot">
      <div className="lp-shot__frame">
        <div className="lp-shot__chrome" aria-hidden="true"><span /><span /><span /><span className="lp-shot__address">{address}</span></div>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ aspectRatio: ratio }} />
      </div>
      <figcaption>
        <span>{caption}</span>
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${caption} screenshot at full size (opens in a new tab)`}>Full size <ExternalLink size={12} aria-hidden="true" /></a>
      </figcaption>
    </figure>
  );
}

const audienceIcons = { school: GraduationCap, food: UtensilsCrossed, code: Code } as const;
const ownershipIcons = { code: GitBranch, data: Database, docs: FileText } as const;

function HomePage() {
  return (
    <div className="lp">
      {/* Hero: one sample student followed through five iEnroll screens */}
      <section className="lp-section lp-hero" id="top" aria-labelledby="page-title">
        <div className="lp-hero__copy">
          <p className="lp-eyebrow lp-hero__kicker"><span className="lp-availability" aria-hidden="true" />{hero.kicker}</p>
          <h1 id="page-title">{hero.headline} <em>{hero.headlineAccent}</em></h1>
          <p className="lp-hero__lead">{hero.lead.split(/(iEnroll|CookShare)/).map((part, i) => (part === "iEnroll" || part === "CookShare") && i < 4 ? <strong key={i}>{part}</strong> : part)}</p>
          <div className="lp-actions">
            <a className="lp-button lp-button--primary" href={consultationHref} target="_blank" rel="noopener noreferrer" data-analytics="booking_click" data-analytics-location="hero">
              {hero.primaryCta} <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="lp-button lp-button--secondary" href="#work" data-analytics="work_click" data-analytics-location="hero">{hero.secondaryCta}</a>
          </div>
          <p className="lp-hero__facts">{hero.facts}</p>
        </div>
        <HeroThread />
      </section>

      <section className="lp-section lp-proof" aria-label="Track record">
        {proofPoints.map((point, i) => (
          <div key={point.title}>
            <span className="lp-num">0{i + 1}</span>
            <strong>{point.title}</strong>
            <p>{point.body}</p>
            <span className="lp-source">{point.source}</span>
          </div>
        ))}
      </section>

      <section className="lp-section" aria-labelledby="who-title">
        <SectionHead eyebrow="Who I work with" title="Small teams whose operations outgrew forms and spreadsheets." id="who-title" />
        <div className="lp-audiences">
          {audiences.map((item, i) => {
            const Icon = audienceIcons[item.icon];
            return (
              <article key={item.title}>
                <div className="lp-audiences__top"><Icon size={26} strokeWidth={1.7} aria-hidden="true" /><span className="lp-num">0{i + 1}</span></div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="lp-audiences__proof">{item.proof}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="lp-section" aria-labelledby="changes-title">
        <SectionHead eyebrow="What changes" title={beforeAfter.title} intro={beforeAfter.intro} id="changes-title" />
        <BeforeAfter />
      </section>

      <section className="lp-section" id="work" aria-labelledby="work-title">
        <SectionHead eyebrow="Selected work" title={work.title} intro={work.intro} id="work-title" />

        <article className="lp-case lp-case--ienroll" id="ienroll">
          <div className="lp-case__body">
            <div className="lp-case__eyebrow"><span className="lp-eyebrow">{ienroll.sector}</span><span className="lp-num">01</span></div>
            <div className="lp-case__title">
              <h3>{ienroll.name}</h3>
              <p>{ienroll.tagline}</p>
              <a href={ienroll.url} target="_blank" rel="noopener noreferrer">{ienroll.domain} ↗</a>
            </div>
            <p className="lp-case__summary">{ienroll.summary}</p>
            <div>
              <p className="lp-label">How the system connects</p>
              <ol className="lp-stepper">
                {ienroll.steps.map((step, i) => (
                  <li key={step.title}><span className="lp-stepper__num">0{i + 1}</span><div><strong>{step.title}</strong><p>{step.detail}</p></div></li>
                ))}
              </ol>
            </div>
            {ienroll.results.length ? (
              <div className="lp-results"><p className="lp-label">Results</p>{ienroll.results.map((r) => <p key={r}>{r}</p>)}</div>
            ) : null}
            <ul className="lp-tags" aria-label="Stack and practices">{ienroll.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="lp-case__shots">
            <BrowserShot src={ienrollAdmin} alt="iEnroll administration portal showing enrollment sales order review" address="beebest.ienroll.co · admin" caption="Admin portal · order review · demo data" ratio="16 / 9" width={1280} height={720} />
            <div className="lp-case__shot-pair">
              <BrowserShot src={ienrollPrograms} alt="iEnroll family portal program catalog" address="beebest.ienroll.co · family" caption="Family portal · demo data" ratio="16 / 10" width={1280} height={720} />
              <BrowserShot src={ienrollStaff} alt="iEnroll teacher work-check roster" address="beebest.ienroll.co · staff" caption="Staff portal · demo data" ratio="16 / 10" width={1280} height={720} />
            </div>
          </div>
        </article>

        <article className="lp-case lp-case--cookshare" id="cookshare">
          <div className="lp-case__split">
            <div className="lp-case__lead-shot">
              <BrowserShot src={cookshareMarketplace} alt="CookShare customer marketplace with scheduled food listings" address="cookshare.us" caption="Customer marketplace · demo data" ratio="2 / 1" width={1280} height={640} />
            </div>
            <div className="lp-case__body lp-case__body--tight">
              <div className="lp-case__eyebrow"><span className="lp-eyebrow">{cookshare.sector}</span><span className="lp-num">02</span></div>
              <div className="lp-case__title">
                <h3>{cookshare.name}</h3>
                <p>{cookshare.tagline}</p>
              </div>
              <p className="lp-case__summary">{cookshare.summary}</p>
              <a className="lp-case__link" href={cookshare.url} target="_blank" rel="noopener noreferrer">{cookshare.domain} ↗</a>
              {cookshare.results.length ? (
                <div className="lp-results"><p className="lp-label">Results</p>{cookshare.results.map((r) => <p key={r}>{r}</p>)}</div>
              ) : null}
            </div>
          </div>
          <TransitMap />
        </article>
      </section>

      {showPricing ? (
        <section className="lp-section" id="services" aria-labelledby="packages-title">
          <SectionHead eyebrow="Packages" title={packagesIntro.title} intro={packagesIntro.intro} id="packages-title" />
          <ol className="lp-roadmap">
            {packages.map((pkg, i) => (
              <li key={pkg.title} className={pkg.recommended ? "is-recommended" : undefined}>
                <div className="lp-roadmap__track" aria-hidden="true"><span>{pkg.step}</span><i className={i === packages.length - 1 ? "is-ongoing" : undefined} /></div>
                <span className="lp-roadmap__duration">{pkg.duration}</span>
                <article className="lp-package">
                  <div className="lp-package__top"><span>{pkg.label}</span>{pkg.recommended ? <span className="lp-package__flag">Start here</span> : null}</div>
                  <h3>{pkg.title}</h3>
                  <p className="lp-package__price"><span>from</span> <strong>{pkg.price}</strong>{pkg.per ? <span>{pkg.per}</span> : null}</p>
                  <div className="lp-package__preview"><PackagePreview kind={pkg.preview} /><span>{pkg.deliverable}</span></div>
                  <p>{pkg.description}</p>
                  <p className="lp-package__proof"><strong>Proof:</strong> {pkg.proof}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section className="lp-section" id="process" aria-labelledby="process-title">
        <SectionHead eyebrow="Working together" title={processIntro.title} intro={showPricing ? processIntro.intro : undefined} id="process-title" />
        <ol className="lp-process">
          {processSteps.map((step) => (
            <li key={step.label}>
              <div className="lp-process__preview"><ProcessPreview kind={step.preview} /></div>
              <div className="lp-process__body"><span className="lp-eyebrow">{step.label}</span><h3>{step.title}</h3><p>{step.body}</p></div>
            </li>
          ))}
        </ol>
        <div className="lp-own">
          <div><p className="lp-eyebrow">{ownership.eyebrow}</p><strong className="lp-own__title">{ownership.title}</strong></div>
          {ownership.points.map((point) => {
            const Icon = ownershipIcons[point.icon];
            return <p key={point.strong} className="lp-own__point"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /><span><strong>{point.strong}</strong>{point.rest}</span></p>;
          })}
        </div>
      </section>

      <section className="lp-section lp-about" id="about" aria-labelledby="about-title">
        <div className="lp-about__copy">
          <p className="lp-eyebrow">About me</p>
          <h2 id="about-title">{about.title}</h2>
          {about.paragraphs.map((p) => <p key={p} className="lp-about__text">{p}</p>)}
          <ol className="lp-career" aria-label="Career path">
            {about.career.map((step, i) => (
              <Fragment key={step}>
                {i > 0 ? <li className="lp-career__arrow" aria-hidden="true">→</li> : null}
                <li className={i === about.career.length - 1 ? "is-current" : undefined}>{step}</li>
              </Fragment>
            ))}
          </ol>
        </div>
        <aside className="lp-about__panel" aria-label="Bryson Benjamin, tools and practices">
          <img className="lp-about__photo" src={brysonHeadshot} alt="Bryson Benjamin" width={1000} height={1500} loading="lazy" decoding="async" />
          <h3>Tools &amp; practices</h3>
          <ul className="lp-tags lp-tags--panel">{about.tools.map((t) => <li key={t}>{t}</li>)}</ul>
          {privatePagesEnabled ? (
            <div className="lp-about__links">
              <Link className="lp-button lp-button--secondary lp-button--sm" to="/resume" data-analytics="resume_click" data-analytics-location="about">View résumé <FileText size={16} aria-hidden="true" /></Link>
              <Link className="lp-button lp-button--secondary lp-button--sm" to="/research">Research paper</Link>
            </div>
          ) : null}
        </aside>
      </section>

      {testimonials.length ? (
        <section className="lp-section lp-quotes" aria-label="What clients say">
          {testimonials.map((t) => (
            <figure key={t.name}><blockquote>“{t.quote}”</blockquote><figcaption><strong>{t.name}</strong>, {t.role}</figcaption></figure>
          ))}
        </section>
      ) : null}

      <section className="lp-section lp-contact" id="contact" aria-labelledby="contact-title">
        <p className="lp-eyebrow">{contact.eyebrow}</p>
        <div className="lp-contact__panel">
          <div className="lp-contact__copy">
            <h2 id="contact-title">{contact.title}</h2>
            <p>{contact.body}</p>
            <a className="lp-contact__email" href={consultationEmail} data-analytics="email_click" data-analytics-location="contact">hello@brysonbenjamin.com</a>
          </div>
          <div className="lp-contact__actions">
            <a className="lp-button lp-button--primary" href={consultationHref} target="_blank" rel="noopener noreferrer" data-analytics="booking_click" data-analytics-location="contact">{hero.primaryCta} <CalendarDays size={17} aria-hidden="true" /></a>
            <span>{contact.hours}</span>
            <a className="lp-button lp-button--secondary" href={linkedInUrl} target="_blank" rel="noopener noreferrer" data-analytics="linkedin_click" data-analytics-location="contact">Connect on LinkedIn ↗</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
