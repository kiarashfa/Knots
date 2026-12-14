<p>
  <a href="https://kiarashfa.github.io/Knots/">
    <img src="public/og-image.jpg" alt="Knots Made Easy: Watch each knot tie itself." width="100%">
  </a>
</p>

<div align="center">

[![Live site](https://img.shields.io/badge/Live_site-kiarashfa.github.io%2FKnots-e6c48f?style=for-the-badge)](https://kiarashfa.github.io/Knots/) [![Donate with PayPal](https://img.shields.io/badge/Donate_on_PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://www.paypal.com/donate/?hosted_button_id=S3BD5XFBMMWSJ) [![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/kiarashfa)

![Website status](https://img.shields.io/website?url=https%3A%2F%2Fkiarashfa.github.io%2FKnots%2F&label=website&style=flat) ![Deployment](https://img.shields.io/github/deployments/kiarashfa/Knots/github-pages?style=flat) ![Last commit](https://img.shields.io/github/last-commit/kiarashfa/Knots?style=flat) ![Commit activity](https://img.shields.io/github/commit-activity/y/kiarashfa/Knots?style=flat) ![Created](https://img.shields.io/github/created-at/kiarashfa/Knots?style=flat) ![Stars](https://img.shields.io/github/stars/kiarashfa/Knots?style=flat)

</div>

**Knots Made Easy** shows how knots are tied, step by step, on a rope that is simulated instead of animated. Pick a knot, watch it tie itself in 3D, and turn, pause or scrub it until each move makes sense.

Ten everyday knots are grouped by the job they do: stopping a rope from slipping, making a loop, tying to a post, joining two ropes and tidying a rope. Each one has a live view you can drag and zoom, a list of steps you can jump between, what the knot is good for, and related knots to try next. A playground lets you put hands on the rope and tie one of your own. There is nothing to install and nothing to sign up for.

Under the hood, it is built with React, React Router and three.js, with no physics library. The rope is a position-based rod simulation that runs in a Web Worker while you watch, and invisible "hands" pull a few points along authored paths while physics does the rest: sagging, friction, collisions and cinching. The pages are prerendered to plain HTML and served by GitHub Pages. A fingerprint test of every knot and a browser test suite guard the result.

## License and credits

The code is released under the [KFA Source-Available License 1.0](LICENSE). It is **source-available, not open source**: you can read it, fork it and run it privately, but deploying it, modifying it and commercial use need written permission.

Forked from [Knots Made Easy](https://github.com/behnamazimi/knots) by [behnamazimi](https://github.com/behnamazimi): the code up to that fork stays under its original MIT license, and everything built since is under the KFA license.

Third-party software, data and media are credited in [THIRD_PARTY.md](THIRD_PARTY.md).

> [!NOTE]
> This is a learning aid, not a safety manual. Real rope differs from the simulated one, so practise with real rope and check any knot by hand before you rely on it.

---

© 2026 Kiarash Farajzadehahary.

Made with ❤️ for anyone who has ever stared at a tangle.
