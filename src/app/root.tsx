import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from 'react-router';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import ConsentBar from '../components/ConsentBar';
import { SITE_DESCRIPTION, SITE_NAME, assetPath } from './shared/site';
import { THEME_COLOR, THEME_SCRIPT } from './shared/ui/ThemeToggle';
import './styles/global.css';
import type { Route } from './+types/root';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={assetPath('favicon.ico')} sizes="32x32" />
        <link rel="icon" href={assetPath('favicon.svg')} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={assetPath('apple-touch-icon.png')} />
        <link rel="manifest" href={assetPath('site.webmanifest')} />
        <meta name="theme-color" content={THEME_COLOR.dark} media="(prefers-color-scheme: dark)" />
        <meta
          name="theme-color"
          content={THEME_COLOR.light}
          media="(prefers-color-scheme: light)"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ConsentBar />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export const meta = () => [
  { title: SITE_NAME },
  { name: 'description', content: SITE_DESCRIPTION },
];

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const message = isRouteErrorResponse(error)
    ? error.status === 404
      ? 'This page isn’t here'
      : 'This page didn’t load'
    : 'This page didn’t load';
  return (
    <main
      style={{ display: 'grid', placeContent: 'center', height: '100dvh', textAlign: 'center' }}
    >
      <h1>{message}</h1>
      <p>
        <Link to="/">Back to the knots</Link>
      </p>
    </main>
  );
}
