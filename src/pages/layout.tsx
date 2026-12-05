import type { Child } from 'hono/jsx';
import { raw } from 'hono/html';
import css from '../../dist/app.css';
import { ArrowIcon, buttonClass } from './ui';

interface LayoutProps {
    origin: string;
    path: string;
    title: string;
    description: string;
    script?: string;
    children: Child;
}

const Layout = ({ origin, path, title, description, script, children }: LayoutProps) => (
    <html lang="en">
        <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={`${origin}${path}`} />
            <meta name="theme-color" content="#07090f" />
            <meta name="color-scheme" content="dark" />
            <meta property="og:type" content="website" />
            <meta property="og:title" content="MSCode Badges" />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={`${origin}${path}`} />
            <link rel="icon" href="/favicon.ico" sizes="32x32" />
            <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
            <link rel="preload" href="/fonts/outfit-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="" />
            <link rel="preload" href="/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="" />
            <style>{raw(css)}</style>
        </head>
        <body class="flex min-h-screen flex-col overflow-x-clip bg-ink font-sans text-[15px] leading-[1.6] text-fg antialiased">
            <div class="relative isolate flex-1">
                <div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] after:absolute after:inset-0 after:bg-linear-to-b after:from-ink/60 after:via-ink/70 after:to-ink" aria-hidden="true">
                    <img src="/img/bg3-1920.webp" srcset="/img/bg3-768.webp 768w, /img/bg3-1920.webp 1920w" sizes="100vw" alt="" fetchpriority="high" class="size-full object-cover object-[50%_70%] opacity-30" />
                </div>
                <header class="page flex h-20 items-center justify-between gap-4">
                    <a href="/" class="inline-flex items-center gap-2.5 font-semibold tracking-[-0.02em] no-underline" aria-label="MSCode Badges">
                        <img src="/img/logo-26.webp" srcset="/img/logo-26.webp 1x, /img/logo-52.webp 2x" alt="" width="26" height="26" class="size-[26px]" />
                        <span>
                            MSCode <em class="font-medium text-muted-fg not-italic">Badges</em>
                        </span>
                    </a>
                    <div class="flex gap-2">
                        <a class={buttonClass({ class: 'max-[480px]:hidden' })} href="https://github.com/mscode-pl/badges">
                            GitHub <ArrowIcon />
                        </a>
                        <a class={buttonClass()} href="https://mscode.pl">
                            mscode.pl <ArrowIcon />
                        </a>
                    </div>
                </header>
                {children}
            </div>
            <footer class="relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-white/12 before:to-transparent">
                <div class="page flex flex-col gap-3 py-6 text-[0.75rem] text-subtle sm:flex-row sm:items-center sm:justify-between [&_a]:no-underline [&_a]:transition-colors [&_a:hover]:text-fg">
                    <p>
                        &copy; {new Date().getFullYear()} MSCode Mateusz Sikorski. Brand icons from <a href="https://github.com/devicons/devicon">devicon</a> (MIT) and{' '}
                        <a href="https://simpleicons.org">Simple Icons</a> (CC0), trademarks of their owners.
                    </p>
                    <nav class="flex gap-4">
                        <a href="/stats">Usage</a>
                        <a href="https://github.com/mscode-pl/badges">GitHub</a>
                        <a href="https://mscode.pl">mscode.pl</a>
                    </nav>
                </div>
            </footer>
            {script && <script src={script} data-origin={origin} defer></script>}
        </body>
    </html>
);

export const renderPage = (props: LayoutProps): string => `<!doctype html>${<Layout {...props} />}`;
