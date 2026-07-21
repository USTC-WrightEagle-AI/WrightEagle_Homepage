import { Links, Outlet, Scripts, ScrollRestoration } from "react-router";

import "./app.css";

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function links() {
  return [
    {
      rel: "icon",
      href: assetUrl("favicon-96x96.png"),
      type: "image/png",
      sizes: "96x96",
    },
    {
      rel: "icon",
      href: assetUrl("favicon.svg"),
      type: "image/svg+xml",
    },
    {
      rel: "shortcut icon",
      href: assetUrl("favicon.ico"),
    },
    {
      rel: "apple-touch-icon",
      href: assetUrl("apple-touch-icon.png"),
      sizes: "180x180",
    },
    {
      rel: "manifest",
      href: assetUrl("site.webmanifest"),
    },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="apple-mobile-web-app-title" content="WrightEagle.AI" />
        <Links />
        <title>WrightEagle.AI</title>
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
