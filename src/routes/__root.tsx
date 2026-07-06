import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md">
        <div className="eyebrow mb-6">Error / 404</div>
        <h1 className="display-xl text-5xl mb-4">Page not found.</h1>
        <p className="text-sm text-muted-foreground mb-8">
          The route you requested is not part of the current network map.
        </p>
        <a
          href="/"
          className="mono-label inline-flex items-center gap-2 border-b border-foreground pb-1"
        >
          Return home →
        </a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md">
        <div className="eyebrow mb-6">System / Interrupted</div>
        <h1 className="display-xl text-4xl mb-4">This page didn't load.</h1>
        <p className="text-sm text-muted-foreground mb-8">
          A transient issue occurred. Retry or return home.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="mono-label border border-foreground px-4 py-2 hover:bg-foreground hover:text-background transition-colors"
          >
            Retry
          </button>
          <a
            href="/"
            className="mono-label border border-border px-4 py-2 hover:border-foreground transition-colors"
          >
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "T2T — Today to Tomorrow. Whatever the hour." },
      {
        name: "description",
        content:
          "T2T (Today to Tomorrow) is a 24/7 micro-station network placing freshly prepared Indian meals in offices, hospitals, campuses and transit — from morning to midnight to next morning.",
      },
      { name: "author", content: "T2T — Today to Tomorrow" },
      { property: "og:title", content: "T2T — Today to Tomorrow. Whatever the hour." },
      {
        property: "og:description",
        content:
          "A food-first micro-station network delivering trusted Indian meals in 30–90 seconds.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0f0f10" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;1,9..144,400&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
