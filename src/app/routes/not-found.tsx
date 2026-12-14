import { Link } from 'react-router';
import { knots } from '../../engine/knots';
import { SITE_NAME, knotPath } from '../shared/site';
import { SiteFooter, SiteHeader } from '../shared/ui/SiteChrome';
import { UndoneKnot } from '../shared/ui/UndoneKnot';
import styles from './not-found.module.css';

export const meta = () => [
  { title: `Not found · ${SITE_NAME}` },
  { name: 'description', content: 'There is no page at this address.' },
  { name: 'robots', content: 'noindex' },
];

/** The 404 page: built to 404.html (see react-router.config.ts) and shown for knots that do not exist. */
export function NotFound() {
  const first = knots[0];
  return (
    <div className="site">
      <SiteHeader />
      <main className={`nf ${styles.page}`}>
        <div className={`nf-text ${styles.text}`}>
          <p className={styles.code}>404</p>
          <h1>This knot came undone.</h1>
          <p className={styles.lead}>
            There is no page at this address. Pick a knot to watch it tie itself, or start with the{' '}
            <Link to={knotPath(first.id)}>{first.name.toLowerCase()}</Link>.
          </p>
          <nav aria-label="Ways out">
            <Link className={styles.back} to="/">
              All the knots <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
        <UndoneKnot className={`nf-art ${styles.art}`} />
      </main>
      <SiteFooter />
    </div>
  );
}

export default NotFound;
