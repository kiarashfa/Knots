import { REPO_URL, SITE_NAME } from '../site';
import styles from './PrivacyNote.module.css';
import { linkClass } from './SiteChrome';

/** The privacy text. The cookie bar's Privacy link ends at #privacy. */
export function PrivacyNote() {
  return (
    <section id="privacy" className={styles.privacy} aria-labelledby="privacy-title">
      <h2 id="privacy-title">Privacy</h2>
      <p>
        {SITE_NAME} has no server and no accounts. Your theme choice and the knot you record in the
        playground stay in this browser.
      </p>
      <p>
        <strong>Analytics.</strong> If you accept analytics in the cookie bar, Google Analytics
        counts visits to this site: the page, which part of the world you visit from and your
        browser type. It never receives your theme choice or the knots you record, and if you
        decline it is not loaded at all. One answer covers every project on kiarashfa.github.io. You
        can change it at any time:{' '}
        <button type="button" className={styles.link} data-consent-open>
          Cookie settings
        </button>
        .
      </p>
      <p>
        Questions about privacy? Open an issue on{' '}
        <a className={linkClass} href={`${REPO_URL}/issues`} target="_blank" rel="noopener">
          GitHub
        </a>{' '}
        or write to{' '}
        <a className={linkClass} href="mailto:kiarashfa@gmail.com">
          kiarashfa@gmail.com
        </a>
        .
      </p>
    </section>
  );
}
