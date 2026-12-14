import { useState } from 'react';
import { Link } from 'react-router';
import { knots } from '../../engine/knots';
import { Player } from '../../engine/playback/player';
import { KnotGrid } from '../features/picker';
import { knotPhysics } from '../../engine/sim/rope';
import { knotPath } from '../shared/site';
import { PrivacyNote } from '../shared/ui/PrivacyNote';
import { SiteFooter, SiteHeader } from '../shared/ui/SiteChrome';
import { KnotStage } from './KnotStage';
import styles from './HomeScreen.module.css';

const first = knots[0];

/** The front page: a live knot to watch, then every knot by the job it does. */
export function HomeScreen() {
  const [player] = useState(() => Player.forKnot(first));
  return (
    <div className="site">
      <SiteHeader />
      <main className={styles.page}>
        <section className={styles.hero} aria-label="A knot being tied">
          <div className={styles.text}>
            <h1>
              Knots, tied slowly enough to follow.
              <span>
                Watch each knot tie itself on a simulated rope. Turn it, pause it, drag through the
                steps.
              </span>
            </h1>
            <p className={styles.honest}>
              Not a video. Invisible hands pull a few points of the rope and physics does the rest.
              Drag to look around.
            </p>
            <Link className={styles.go} to={knotPath(first.id)}>
              How to tie the {first.name.toLowerCase()} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <KnotStage
            knot={first}
            player={player}
            physics={knotPhysics(first)}
            className={styles.stage}
          />
        </section>
        <KnotGrid knots={knots} />
        <PrivacyNote />
      </main>
      <SiteFooter />
    </div>
  );
}
