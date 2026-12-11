import { useCallback } from "react";
import { ArrowRight, Check, ExternalLink, FileText, GitBranch, Mail, Layers3, Workflow, Wrench, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { Mascot } from "../components/brand/Mascot";
import { RiverBuildLog } from "../components/feed/RiverBuildLog";
import { Section } from "../components/layout/Section";
import { WorkShowcase } from "../components/work/WorkShowcase";
import { posts, projects } from "../content/home";
import { approach, caseStudies, engagements, services } from "../content/consulting";
import {
  SaSaScene,
  useSaSaAnchor,
  useSaSaPageAction,
  useSaSaSectionScene,
  useSaSaSafeZone
} from "../features/sa-sa/SaSaSceneProvider";
import type { SaSaPageActionInput } from "@bryson-benjamin/sa-sa-contracts";

const homeScene = {
  id: "home",
  priority: 10,
  anchors: [
    { id: "home-hero", placement: "inline-end", availability: "all" },
    { id: "home-work", placement: "block-end", availability: "desktop" }
  ],
  safeZones: [{ id: "home-primary-actions" }],
  content: [
    { type: "section", id: "services" },
    { type: "section", id: "work" },
    { type: "section", id: "about" }
  ],
  actions: [
    { id: "scroll-to-section", label: "Show a page section" }
  ]
} as const;

const writingScene = {
  id: "home-writing",
  priority: 15,
  anchors: [{ id: "home-writing", placement: "inline-start", availability: "desktop" }],
  safeZones: [{ id: "home-writing-posts" }],
  content: [{ type: "document", id: "portfolio-writing" }],
  actions: [{ id: "scroll-to-section", label: "Show a page section" }]
} as const;

function isScrollToSectionInput(input: SaSaPageActionInput) {
  return (
    Object.keys(input).length === 1 &&
    (input.sectionId === "work" || input.sectionId === "about" || input.sectionId === "writing" || input.sectionId === "services" || input.sectionId === "contact")
  );
}

function HomePage() {
  const heroAnchorRef = useSaSaAnchor("home-hero");
  const workAnchorRef = useSaSaAnchor("home-work");
  const primaryActionsRef = useSaSaSafeZone("home-primary-actions");
  const writingAnchorRef = useSaSaAnchor("home-writing");
  const writingPostsRef = useSaSaSafeZone("home-writing-posts");
  const writingSceneRef = useSaSaSectionScene(writingScene);
  const writingRef = useCallback(
    (element: HTMLDivElement | null) => {
      writingAnchorRef(element);
      writingSceneRef(element);
    },
    [writingAnchorRef, writingSceneRef]
  );
  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) throw new Error("Sa-Sa section is unavailable.");
    section.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  }, []);

  useSaSaPageAction("scroll-to-section", (input) => scrollToSection(input.sectionId), isScrollToSectionInput);

  return (
    <>
      <SaSaScene scene={homeScene} />
      <Section className="consult-hero">
        <div className="consult-hero__main">
          <div className="consult-hero__copy">
            <p className="hero-kicker"><span className="consult-availability" /> Independent technical consulting · Solutions engineering</p>
            <h1 id="page-title">Make complex systems <em>work better.</em></h1>
            <p className="consult-hero__lead">
              I’m Bryson Benjamin. I help startups and small businesses translate operational problems
              into reliable software, connect systems, and bring products from scope to deployment.
            </p>
            <div className="hero-actions" ref={primaryActionsRef}>
              <a className="bb-button bb-button--lg bb-button--primary" href="#contact">
                Discuss a project <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="bb-button bb-button--lg bb-button--secondary" href="#work">Explore my work</a>
            </div>
            <p className="consult-hero__note">San Francisco Bay Area · Remote collaboration · Open to consulting and solutions roles</p>
          </div>
          <aside className="consult-hero__panel" aria-label="Areas of expertise" ref={heroAnchorRef}>
            <div className="consult-panel__top"><span>01 / WHAT I DO</span><Mascot decorative size={52} /></div>
            <div className="consult-panel__line"><Compass size={24} aria-hidden="true" /><div><strong>Clarify the problem</strong><span>Discovery, scoping & system design</span></div></div>
            <div className="consult-panel__line"><Layers3 size={24} aria-hidden="true" /><div><strong>Build the solution</strong><span>Full-stack software & integrations</span></div></div>
            <div className="consult-panel__line"><Workflow size={24} aria-hidden="true" /><div><strong>Improve the workflow</strong><span>Automation, QA & deployment</span></div></div>
            <div className="consult-panel__footer"><span>PRODUCT THINKING</span><span>+</span><span>ENGINEERING</span></div>
          </aside>
        </div>
        <div className="consult-proof-strip">
          <div><span>01</span><strong>Business-first</strong><p>Start with processes, people and outcomes.</p></div>
          <div><span>02</span><strong>Hands-on implementation</strong><p>Work from the roadmap through the code.</p></div>
          <div><span>03</span><strong>Production-minded</strong><p>Consider testing, deployment and ongoing support.</p></div>
        </div>
      </Section>

      <Section className="consult-section" eyebrow="01 / Services" id="services">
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

      <Section className="consult-section consult-work" eyebrow="02 / Selected engagements" id="work">
        <div className="consult-section__heading" ref={workAnchorRef}>
          <h2>Work grounded in real products.</h2>
          <p>Examples of software, technical problem-solving and product implementation. Each describes my specific contribution rather than claiming sole ownership of the product.</p>
        </div>
        <div className="consult-case-grid">
          {caseStudies.map((study, index) => <article className="consult-case" id={study.id} key={study.id}>
            <div className="consult-case__eyebrow"><span>{study.sector}</span><span>0{index + 1}</span></div>
            <div className="consult-case__head"><h3>{study.name}</h3><p>{study.title}</p><span>{study.role}</span></div>
            <div className="consult-case__section"><h4>Challenge</h4><p>{study.challenge}</p></div>
            <div className="consult-case__section"><h4>My contribution</h4><ul>{study.contribution.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="consult-case__section consult-case__outcome"><h4>Delivery</h4><p>{study.outcome}</p></div>
            <div className="consult-tags">{study.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </article>)}
        </div>
      </Section>

      <Section className="consult-section" eyebrow="03 / Working together" id="approach">
        <div className="consult-section__heading"><h2>Clear scope. Visible delivery.</h2><p>I work with you to define a practical engagement rather than prescribe technology before understanding the problem.</p></div>
        <div className="consult-process">
          {approach.map((step, index) => <article key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}
        </div>
        <div className="consult-engagement-grid">
          {engagements.map(item => <article key={item.title}><span className="consult-label">{item.timing}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}
        </div>
        <p className="consult-scope-note">Engagements are quoted based on scope, complexity and agreed deliverables. An introductory conversation is a chance to determine whether there’s a fit.</p>
      </Section>

      <Section className="consult-section consult-about" eyebrow="04 / About me" id="about">
        <div className="consult-about__grid">
          <div><h2>Product-minded, technically hands-on.</h2><p>I combine product management, software engineering and an understanding of business operations. I studied economics and data science at NYU and have worked across education, marketplaces, fintech QA and enterprise process analysis.</p><p>I use AI-assisted tooling to accelerate exploration and implementation, while treating requirements, validation and maintainability as engineering responsibilities.</p></div>
          <div className="consult-stack"><h3>Tools & practices</h3><div className="consult-tags">{["React", "TypeScript", "Python", "Django", "SQL / Postgres", "REST APIs", "OAuth", "Cloudflare", "GCP", "CI/CD", "Testing", "MCP / AI integration"].map(tag => <span key={tag}>{tag}</span>)}</div><Link className="bb-button bb-button--md bb-button--secondary" to="/resume">View resume <FileText size={17} aria-hidden="true" /></Link></div>
        </div>
      </Section>

      <Section className="consult-section consult-contact" eyebrow="05 / Get in touch" id="contact">
        <div className="consult-contact__panel">
          <div><h2>Have a problem worth solving?</h2><p>Tell me about your business, the current workflow or application, and what you’d like to improve. We can discuss the scope and find a practical next step.</p><p className="consult-contact__email">hello@brysonbenjamin.com</p></div>
          <div className="consult-contact__actions"><a className="bb-button bb-button--lg bb-button--primary" href="mailto:hello@brysonbenjamin.com?subject=Technical%20consulting%20inquiry">Start a conversation <Mail size={18} aria-hidden="true" /></a><a className="bb-button bb-button--md bb-button--secondary" href="https://www.linkedin.com/in/bryson-benjamin-41677a21b/">Connect on LinkedIn <ExternalLink size={17} aria-hidden="true" /></a><a className="bb-button bb-button--md bb-button--ghost" href="https://github.com/BrysonBenjamin">GitHub <GitBranch size={17} aria-hidden="true" /><ExternalLink size={14} aria-hidden="true" /></a></div>
        </div>
      </Section>

      <Section className="work-section consult-lab" eyebrow="The build lab" id="lab">
        <div className="section-heading"><h2>Technical exploration, in public.</h2><p>Personal projects, research and the ongoing construction of this site.</p></div>
        <WorkShowcase projects={projects} />
      </Section>
      <RiverBuildLog />

      <Section className="writing-section" eyebrow="Writing" id="writing">
        <div className="section-heading" ref={writingRef}>
          <h2>Notes from the bench.</h2>
          <p>Short pieces on product systems, documentation, and shipping in public.</p>
        </div>

        <div className="post-list" ref={writingPostsRef}>
          {posts.map((post) => (
            <article className="post-link" key={post.title}>
              <span className="post-link__title">{post.title}</span>
              <span className="post-link__meta">
                {post.date} / {post.minutes} min
              </span>
              <p>{post.teaser}</p>
            </article>
          ))}
        </div>
      </Section>

    </>
  );
}

export default HomePage;
