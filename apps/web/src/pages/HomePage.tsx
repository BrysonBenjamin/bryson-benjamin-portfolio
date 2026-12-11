import { ArrowRight, Check, ExternalLink, FileText, CalendarDays, Layers3, Workflow, Wrench, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { Section } from "../components/layout/Section";
import { approach, caseStudies, engagements, services } from "../content/consulting";
import { consultationEmail, consultationHref, consultationLabel } from "../content/contact";
import cookshareMarketplace from "../assets/cookshare-marketplace.jpg";
import ienrollPrograms from "../assets/ienroll-programs.jpg";
import cookshareVendor from "../assets/cookshare-vendor.jpg";
import cookshareDistributor from "../assets/cookshare-distributor.jpg";
import ienrollStaff from "../assets/ienroll-staff.jpg";
import ienrollAdmin from "../assets/ienroll-admin.jpg";

const portalPreviews = {
  "cookshare-marketplace": { src: cookshareMarketplace, alt: "CookShare customer marketplace with scheduled food listings", width: 1280, height: 640 },
  "cookshare-vendor": { src: cookshareVendor, alt: "CookShare vendor product catalog with pricing, lifecycle controls and drop scheduling", width: 1280, height: 654 },
  "cookshare-distributor": { src: cookshareDistributor, alt: "CookShare distributor order manifest showing demo orders, pickup locations and item quantities", width: 1280, height: 658 },
  "ienroll-programs": { src: ienrollPrograms, alt: "iEnroll family portal sidebar and program catalog with enrollment options", width: 1280, height: 720 },
  "ienroll-staff": { src: ienrollStaff, alt: "iEnroll teacher portal sidebar and classroom worksheet work-check roster", width: 1280, height: 720 },
  "ienroll-admin": { src: ienrollAdmin, alt: "iEnroll administration portal sidebar and enrollment sales order review table", width: 1280, height: 720 },
} as const;

function HomePage() {
  return (
    <>
      <Section className="consult-hero">
        <div className="consult-hero__main">
          <div className="consult-hero__copy">
            <p className="hero-kicker"><span className="consult-availability" /> Independent technical consulting · Solutions engineering</p>
            <h1 id="page-title">Make complex systems <em>work better.</em></h1>
            <p className="consult-hero__lead">
              I’m Bryson Benjamin. I help small teams build and improve the software they depend on,
              from customer-facing products to internal tools and systems integrations.
            </p>
            <div className="hero-actions">
              <a className="bb-button bb-button--lg bb-button--primary" href={consultationHref} target="_blank" rel="noopener noreferrer" data-analytics="booking_click" data-analytics-location="hero">
                Book an introductory call <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="bb-button bb-button--lg bb-button--secondary" href="#work" data-analytics="work_click" data-analytics-location="hero">Explore my work</a>
            </div>
            <p className="consult-hero__note">San Francisco Bay Area · Remote engagements</p>
          </div>
          <aside className="consult-hero__panel" aria-label="Areas of expertise">
            <div className="consult-panel__top"><span>A practical approach</span></div>
            <div className="consult-panel__line"><Compass size={24} aria-hidden="true" /><div><strong>Clarify the problem</strong><span>Discovery, scoping & system design</span></div></div>
            <div className="consult-panel__line"><Layers3 size={24} aria-hidden="true" /><div><strong>Build the solution</strong><span>Full-stack software & integrations</span></div></div>
            <div className="consult-panel__line"><Workflow size={24} aria-hidden="true" /><div><strong>Improve the workflow</strong><span>Automation, QA & deployment</span></div></div>
            <div className="consult-panel__footer"><span>Product thinking</span><span>+</span><span>Engineering</span></div>
          </aside>
        </div>
        <div className="consult-proof-strip">
          <div><span>01</span><strong>Business-first</strong><p>Start with processes, people and outcomes.</p></div>
          <div><span>02</span><strong>Hands-on implementation</strong><p>Work from the roadmap through the code.</p></div>
          <div><span>03</span><strong>Production-minded</strong><p>Consider testing, deployment and ongoing support.</p></div>
        </div>
      </Section>

      <Section className="consult-section" eyebrow="Services" id="services">
        <div className="consult-section__heading">
          <h2>Where I can help.</h2>
          <p>Focused technical engagements for teams with real operational problems, growing products, or existing software in need of improvement.</p>
        </div>
        <div className="consult-service-grid">
          {services.map((service, index) => {
            const Icon = [Compass, Layers3, Workflow, Wrench][index];
            return <article className="consult-service" key={service.number}>
              <div className="consult-service__top"><Icon size={25} aria-hidden="true" /><span>{service.number}</span></div>
              <h3>{service.title}</h3>
              <p>{service.short}</p>
              <ul>{service.examples.map(example => <li key={example}><Check size={15} aria-hidden="true" />{example}</li>)}</ul>
              <div className="consult-service__deliverable"><span>Typical deliverable</span>{service.deliverable}</div>
            </article>;
          })}
        </div>
      </Section>

      <Section className="consult-section consult-work" eyebrow="Selected work" id="work">
        <div className="consult-section__heading">
          <h2>Work grounded in real products.</h2>
          <p>Two connected product ecosystems — each with distinct user-facing portals and shared business workflows. Explore how the software supports the people who use it.</p>
        </div>
        <div className="consult-case-grid">
          {caseStudies.map((study, index) => <article className="consult-case" id={study.id} key={study.id}>
            <div className="consult-case__eyebrow"><span>{study.sector}</span><span>0{index + 1}</span></div>
            <div className="consult-case__head"><h3>{study.name}</h3><p>{study.title}</p><span>{study.role}</span><a className="consult-case__link" href={study.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${study.name} (opens in a new tab)`}>{study.domain} <ExternalLink size={15} aria-hidden="true" /></a></div>
            <div className="consult-case__section consult-ecosystem"><h4>Business model & challenge</h4><p>{study.challenge}</p><p>{study.ecosystem}</p></div>
            <div className="consult-case__section consult-ecosystem"><h4>How the system connects</h4>
              <ol className="consult-workflow" aria-label={`${study.name} business workflow`}>
                {study.workflow.map((step, i) => <li key={step.title}><span className="consult-workflow__number">0{i + 1}</span><div><strong>{step.title}</strong><p>{step.detail}</p></div></li>)}
              </ol>
            </div>
            <div className="consult-case__section consult-ecosystem"><h4>Product suite · three portals</h4>
              <div className="consult-portals">
                {study.portals.map((portal, i) => {
                  const preview = portalPreviews[portal.id];
                  return <section className="consult-portal" key={portal.id}>
                    <div className="consult-portal__label"><span>0{i + 1} / {portal.audience}</span></div>
                    <h5>{portal.title}</h5><p>{portal.description}</p>
                    <figure className="consult-case__preview">
                      <a className="consult-case__image consult-portal__image" href={preview.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${portal.title} screenshot at full size`}><img src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} loading="lazy" decoding="async" /></a>
                      <figcaption>{portal.caption} <a href={preview.src} target="_blank" rel="noopener noreferrer" aria-label={`View ${portal.title} screenshot at full size`}>Full size <ExternalLink size={12} aria-hidden="true" /></a></figcaption>
                    </figure>
                  </section>;
                })}
              </div>
            </div>
            <div className="consult-case__section"><h4>My contribution</h4><ul>{study.contribution.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="consult-case__section consult-case__outcome"><h4>Delivery</h4><p>{study.outcome}</p></div>
            <div className="consult-tags">{study.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </article>)}
        </div>
      </Section>

      <Section className="consult-section" eyebrow="Working together" id="approach">
        <div className="consult-section__heading"><h2>Clear scope. Visible delivery.</h2><p>I work with you to define a practical engagement rather than prescribe technology before understanding the problem.</p></div>
        <div className="consult-process">
          {approach.map((step, index) => <article key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}
        </div>
        <div className="consult-engagement-grid">
          {engagements.map(item => <article key={item.title}><span className="consult-label">{item.timing}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
        <p className="consult-scope-note">Engagements are quoted based on scope, complexity and agreed deliverables. An introductory conversation is a chance to determine whether there’s a fit.</p>
      </Section>

      <Section className="consult-section consult-about" eyebrow="About me" id="about">
        <div className="consult-about__grid">
          <div><h2>Product-minded, technically hands-on.</h2><p>My background spans product management, software engineering, fintech QA and business-process analysis. I earned a B.A. in Economics and a B.S. in Data Science at NYU / NYU Shanghai.</p><p>I use AI-assisted tooling to accelerate exploration and implementation, while treating requirements, validation and maintainability as engineering responsibilities.</p></div>
          <div className="consult-stack"><h3>Tools & practices</h3><div className="consult-tags">{["React", "TypeScript", "Python", "Django", "SQL / Postgres", "REST APIs", "OAuth", "Cloudflare", "GCP", "CI/CD", "Testing", "MCP / AI integration"].map(tag => <span key={tag}>{tag}</span>)}</div><Link className="bb-button bb-button--md bb-button--secondary" to="/resume" data-analytics="resume_click" data-analytics-location="about">View resume <FileText size={17} aria-hidden="true" /></Link></div>
        </div>
      </Section>

      <Section className="consult-section consult-contact" eyebrow="Get in touch" id="contact">
        <div className="consult-contact__panel">
          <div><h2>Let's talk about your project.</h2><p>Start with a 20-minute introductory conversation about your business, the workflow or application you want to improve, and your goals. No commitment required.</p><p className="consult-contact__email"><a href={consultationEmail} data-analytics="email_click" data-analytics-location="contact">hello@brysonbenjamin.com</a></p></div>
          <div className="consult-contact__actions"><a className="bb-button bb-button--lg bb-button--primary" href={consultationHref} target="_blank" rel="noopener noreferrer" data-analytics="booking_click" data-analytics-location="contact">{consultationLabel} <CalendarDays size={18} aria-hidden="true" /></a><a className="bb-button bb-button--md bb-button--secondary" href="https://www.linkedin.com/in/bryson-benjamin-41677a21b/" data-analytics="linkedin_click" data-analytics-location="contact">Connect on LinkedIn <ExternalLink size={17} aria-hidden="true" /></a></div>
        </div>
      </Section>
    </>
  );
}

export default HomePage;
