import { privatePagesEnabled } from "../../config/privatePages";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>Bryson Benjamin · Technical consulting & solutions engineering</p>
        <div className="site-footer__links">
          <a href="/#services">Packages</a>
          {privatePagesEnabled && (
            <>
              <a href="/research">Research</a>
              <a href="/resume" data-analytics="resume_click" data-analytics-location="footer">Resume</a>
            </>
          )}
          <a href="https://www.linkedin.com/in/bryson-benjamin-41677a21b/" data-analytics="linkedin_click" data-analytics-location="footer">LinkedIn</a>
          <a href="https://github.com/BrysonBenjamin" data-analytics="github_click" data-analytics-location="footer">GitHub</a>
          <a href="mailto:hello@brysonbenjamin.com" data-analytics="email_click" data-analytics-location="footer">Email</a>
        </div>
      </div>
      <p className="consult-privacy">Analytics measures aggregate visits and link clicks without analytics cookies or persistent visitor identifiers.</p>
    </footer>
  );
}
