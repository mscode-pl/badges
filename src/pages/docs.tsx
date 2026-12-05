import type { Child } from 'hono/jsx';
import { categories, keywords, presets } from '../icons/categories';
import { aliasesOf, iconIds, icons } from '../icons/registry';
import { named } from '../render/colors';
import { renderPage } from './layout';
import { Card, Code, CopyRow, Eyebrow, Field, Intro, SearchIcon, Segmented, Stage, buttonClass, fieldLabel, inputBase, inputClass } from './ui';

interface Example {
    title: string;
    path: string;
    alt: string;
}

interface Group {
    id: string;
    title: string;
    intro: Child;
    examples: Example[];
}

const groups: Group[] = [
    {
        id: 'static',
        title: 'Static',
        intro: (
            <>
                <Code>/badge/&lt;label&gt;/&lt;message&gt;/&lt;color&gt;</Code>. <Code>_</Code> is a space, <Code>__</Code> an underscore. Leave out the label for one segment.
            </>
        ),
        examples: [
            { title: 'Label and message', path: '/badge/node/22+/339933', alt: 'Node 22+' },
            { title: 'Default blue', path: '/badge/license/MIT', alt: 'License MIT' },
            { title: 'With an icon', path: '/badge/built_with/Hono/E36002?icon=hono', alt: 'Built with Hono' },
        ],
    },
    {
        id: 'buttons',
        title: 'Buttons',
        intro: (
            <>
                <Code>style=button</Code> for profile links and calls to action. With one segment, the color goes in the query.
            </>
        ),
        examples: [
            { title: 'Website', path: '/badge/mscode.pl?style=button&icon=web', alt: 'mscode.pl' },
            { title: 'Discord', path: '/badge/Discord?style=button&icon=discord&color=5865F2', alt: 'Discord' },
            { title: 'E-mail', path: '/badge/kontakt@mscode.pl?style=button&icon=email&color=111111', alt: 'E-mail' },
        ],
    },
    {
        id: 'npm',
        title: 'npm',
        intro: (
            <>
                Scoped packages work as they are. Downloads also come per week (<Code>dw</Code>) and per year (<Code>dy</Code>).
            </>
        ),
        examples: [
            { title: 'Version', path: '/npm/v/@mscode-pl/email-lint', alt: 'npm version' },
            { title: 'Downloads per month', path: '/npm/dm/@mscode-pl/email-lint', alt: 'npm downloads' },
            { title: 'License', path: '/npm/l/@mscode-pl/email-lint', alt: 'License' },
        ],
    },
    {
        id: 'packagist',
        title: 'Packagist',
        intro: (
            <>
                Pre-releases are skipped while a stable release exists. Downloads also come per month (<Code>dm</Code>) and per day (<Code>dd</Code>).
            </>
        ),
        examples: [
            { title: 'Version', path: '/packagist/v/mscode-pl/laravel-react-email', alt: 'Packagist version' },
            { title: 'Total downloads', path: '/packagist/dt/mscode-pl/laravel-react-email', alt: 'Packagist downloads' },
            { title: 'License', path: '/packagist/l/mscode-pl/laravel-react-email', alt: 'License' },
        ],
    },
    {
        id: 'github',
        title: 'GitHub',
        intro: (
            <>
                The workflow badge shows the last completed run. Add <Code>?branch=</Code> to pick a branch.
            </>
        ),
        examples: [
            { title: 'Workflow status', path: '/github/actions/mscode-pl/email-lint/ci.yml?branch=master&label=tests', alt: 'Tests' },
            { title: 'Stars', path: '/github/stars/mscode-pl/email-lint', alt: 'GitHub stars' },
            { title: 'License', path: '/github/license/mscode-pl/email-lint', alt: 'License' },
        ],
    },
    {
        id: 'profile',
        title: 'Profile',
        intro: (
            <>
                <Code>/views/&lt;name&gt;</Code> counts every view of your profile README and is never cached; <Code>?base=</Code> adds a starting number when you move from another counter.{' '}
                <Code>/wakatime/&lt;user&gt;</Code> shows your coding time (stats must be public); add a range after the user: <Code>7d</Code>, <Code>30d</Code>, <Code>6m</Code>, <Code>1y</Code> or{' '}
                <Code>all</Code>, and <Code>?lang=TypeScript</Code> for one language. <Code>/wakapi/&lt;user&gt;</Code> works the same for Wakapi, on wakapi.dev or your own instance with{' '}
                <Code>?instance=wakapi.example.com</Code>.
            </>
        ),
        examples: [
            { title: 'Profile views', path: '/views/mscode-badges-demo', alt: 'Profile views' },
            { title: 'With an icon and a start', path: '/views/mscode-badges-demo?icon=github&color=gray&base=1000', alt: 'Profile views' },
        ],
    },
];

const options: [string, Child][] = [
    ['theme', <><Code>light</Code> (default) or <Code>dark</Code>. Pair both in <Code>&lt;picture&gt;</Code>.</>],
    ['style', <><Code>flat</Code> (default) or <Code>button</Code>. <Code>for-the-badge</Code> works too.</>],
    ['color', <>Hex without <Code>#</Code>, or a name below.</>],
    ['labelColor', <>Label background, same values as <Code>color</Code>.</>],
    ['label', <>Replaces the label. <Code>label=</Code> drops it.</>],
    ['icon', <>Any icon id from the list. <Code>logo</Code> works too.</>],
];

const swatches = ['blue', 'green', 'red', 'orange', 'yellow', 'purple', 'pink', 'gray', 'black'];

const withTheme = (path: string, theme: string) => `${path}${path.includes('?') ? '&' : '?'}theme=${theme}`;

const Example = ({ origin, example }: { origin: string; example: Example }) => (
    <div class="min-w-0">
        <Eyebrow>{example.title}</Eyebrow>
        <Stage dark={<img src={withTheme(example.path, 'dark')} alt={example.alt} loading="lazy" />} light={<img src={withTheme(example.path, 'light')} alt="" loading="lazy" />} />
        <CopyRow text={`![${example.alt}](${origin}${example.path})`} label={`${example.title} Markdown`} />
    </div>
);

const Hero = ({ iconCount }: { iconCount: number }) => (
    <>
        <div class="rise">
            <h1 class="text-[2.15rem] leading-[1.08] font-semibold tracking-[-0.025em] sm:text-[2.85rem] [&>span]:block">
                <span>Badges and icons</span>
                <span class="text-gradient">for your README</span>
            </h1>
            <p class="mt-4 max-w-xl text-base leading-[1.65] text-muted-fg">
                Static and live badges for npm, Packagist and GitHub, profile buttons and tech icon rows. Light and dark, drawn as vector paths so they look the same everywhere. Free, no
                sign-up.
            </p>
        </div>
        <ul class="rise mt-8 flex flex-wrap gap-2 [--delay:60ms]" aria-label="Features">
            {['Light and dark', 'npm', 'Packagist', 'GitHub Actions', 'Profile views', 'WakaTime', `${iconCount} icons`, 'MIT'].map((chip) => (
                <li class="inline-flex h-5 items-center rounded-[0.3rem] border border-input bg-chip px-[0.35rem] text-[0.75rem] font-medium">{chip}</li>
            ))}
        </ul>
        <nav class="rise mt-5 flex flex-wrap gap-2 [--delay:100ms]" aria-label="Sections">
            <a class={buttonClass({ primary: true })} href="#builder">
                Make a badge
            </a>
            {[
                ['#static', 'Badges'],
                ['#icons', 'Icons'],
                ['#profile', 'Profile'],
                ['#options', 'Options'],
            ].map(([href, label]) => (
                <a class={buttonClass()} href={href}>
                    {label}
                </a>
            ))}
        </nav>
    </>
);

const BadgeBuilder = ({ ids }: { ids: string[] }) => (
    <Card id="builder" title="Make a badge" intro="Type, pick, copy. The preview updates as you go." wide delay={120}>
        <form id="form" autocomplete="off" class="mt-5 grid gap-6 min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] min-[860px]:items-start">
            <div class="grid grid-cols-2 gap-3.5">
                <Field label="Label" htmlFor="f-label">
                    <input id="f-label" name="label" value="node" placeholder="Optional" class={inputClass} />
                </Field>
                <Field label="Message" htmlFor="f-message">
                    <input id="f-message" name="message" value="22+" placeholder="Required" class={inputClass} />
                </Field>
                <Field label="Color" htmlFor="f-color">
                    <input id="f-color" name="color" value="339933" placeholder="Hex or name" spellcheck={false} class={inputClass} />
                    <div class="mt-1 flex flex-wrap gap-1.5">
                        {swatches.map((name) => (
                            <button
                                type="button"
                                data-color={name}
                                style={`background: ${named[name]}`}
                                title={name}
                                aria-label={`Use ${name}`}
                                class="size-[1.375rem] cursor-pointer rounded-[0.4rem] border border-white/14 transition-transform hover:-translate-y-px"
                            ></button>
                        ))}
                    </div>
                </Field>
                <Field label="Icon" htmlFor="f-icon">
                    <input id="f-icon" name="icon" list="icon-ids" placeholder="e.g. nodejs" spellcheck={false} class={inputClass} />
                    <datalist id="icon-ids">
                        {ids.map((id) => (
                            <option value={id} />
                        ))}
                    </datalist>
                </Field>
                <Segmented
                    legend="Style"
                    name="style"
                    checked="flat"
                    options={[
                        ['flat', 'Flat'],
                        ['button', 'Button'],
                    ]}
                    class="col-span-full"
                />
            </div>
            <div class="grid min-w-0 gap-2">
                <Stage dark={<img id="preview-dark" alt="Preview on dark" />} light={<img id="preview-light" alt="Preview on light" />} class="[&>span]:min-h-26" />
                <Eyebrow class="mt-2">Markdown</Eyebrow>
                <CopyRow id="badge-md" label="Markdown" />
                <Eyebrow class="mt-2">HTML with light and dark</Eyebrow>
                <CopyRow id="badge-html" label="HTML" />
            </div>
        </form>
    </Card>
);

const Options = () => (
    <Card id="options" title="Options" intro="Query parameters that work on every badge." delay={460}>
        <dl class="mt-5">
            {options.map(([name, text]) => (
                <div class="flex items-baseline justify-between gap-6 border-t border-border py-3 text-[0.9375rem] first:border-t-0 first:pt-0">
                    <dt class="font-mono text-[0.875rem]">{name}</dt>
                    <dd class="text-right text-muted-fg">{text}</dd>
                </div>
            ))}
        </dl>
        <Intro>
            Color names:{' '}
            {swatches.map((name, i) => (
                <>
                    {i > 0 && ' '}
                    <Code>{name}</Code>
                </>
            ))}
            .
        </Intro>
    </Card>
);

const hint = 'text-[0.875rem] text-muted-fg';
const kbd = 'leading-[normal] rounded-[0.3rem] border border-input px-[0.35rem] font-mono text-[0.75rem] font-medium';

const IconRowBuilder = () => (
    <div id="ib" data-empty class="group/ib mt-5 grid scroll-mt-6 gap-4 rounded-[0.875rem] border border-input bg-white/2 p-4">
        <div class="flex flex-wrap items-end gap-x-6 gap-y-4">
            <Segmented
                legend="Theme"
                name="ib-theme"
                id="ib-theme"
                checked="auto"
                options={[
                    ['auto', 'Auto'],
                    ['dark', 'Dark'],
                    ['light', 'Light'],
                    ['color', 'Color'],
                ]}
            />
            <Field label="Per line" htmlFor="ib-perline">
                <input id="ib-perline" type="number" min="1" max="50" value="15" inputmode="numeric" class={`${inputClass} w-[5.5rem]`} />
            </Field>
            <div class="grid min-w-0 content-start gap-1.5">
                <span class={fieldLabel}>Start from</span>
                <div class="flex flex-wrap gap-1.5">
                    {presets.map((preset) => (
                        <button type="button" class={buttonClass({ small: true })} data-preset={preset.ids.join(',')}>
                            {preset.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
        <div class="grid gap-2.5">
            <p class={`${hint} group-not-data-empty/ib:hidden`}>
                Nothing picked yet. Click icons below, search with <kbd class={kbd}>/</kbd>, or start from a preset.
            </p>
            <ol id="ib-list" aria-label="Your icons, in order" class="flex flex-wrap gap-1.5 empty:hidden"></ol>
            <p class={`${hint} group-data-empty/ib:hidden`}>
                Drag to reorder, or focus an icon and use the arrow keys.{' '}
                <button type="button" id="ib-clear" class="cursor-pointer text-fg underline underline-offset-3">
                    Clear all
                </button>
            </p>
        </div>
        <div class="grid min-w-0 gap-2 group-data-empty/ib:hidden">
            <Stage
                id="ib-stage"
                dark={<img id="ib-dark" alt="Your row on dark" />}
                light={<img id="ib-light" alt="Your row on light" />}
                class="not-data-[theme=auto]:grid-cols-1 [&>span]:min-h-20 [&_img]:max-h-28"
            />
            <Eyebrow id="ib-html-label">HTML with light and dark</Eyebrow>
            <CopyRow id="row-html" label="HTML" />
            <Eyebrow>Markdown</Eyebrow>
            <CopyRow id="row-md" label="Markdown" />
            <Eyebrow>Link to this row</Eyebrow>
            <CopyRow id="row-link" label="link" />
        </div>
    </div>
);

const IconCell = ({ id }: { id: string }) => {
    const icon = icons[id]!;
    const search = [id, icon.title, ...aliasesOf(id), keywords[id] ?? ''].join(' ').toLowerCase();
    return (
        <li data-search={search}>
            <button
                type="button"
                data-id={id}
                aria-pressed="false"
                title={icon.title}
                class="group/icon order-badge relative flex w-full cursor-pointer flex-col items-center gap-[0.4rem] rounded-xl border border-transparent px-1 pt-3 pb-2 transition-colors hover:border-border hover:bg-accent aria-pressed:border-brand/55 aria-pressed:bg-brand/10"
            >
                <img src={`/icons?i=${id}`} alt="" width="40" height="40" loading="lazy" class="transition-transform group-active/icon:scale-94" />
                <span class="max-w-full truncate font-mono text-[0.75rem] text-muted-fg group-aria-pressed/icon:text-fg">{id}</span>
            </button>
        </li>
    );
};

const IconPicker = ({ ids }: { ids: string[] }) => (
    <Card
        id="icons"
        title="Icons"
        wide
        delay={520}
        intro={
            <>
                Rows of icons in one image, <Code>/icons?i=react,ts,hono</Code>. Three themes: <Code>dark</Code> (default), <Code>light</Code> and <Code>color</Code>, where every tile takes its
                brand colour. <Code>perline=</Code> wraps the row (15 by default). Sized like skillicons, so <Code>height="40"</Code> keeps working.
            </>
        }
    >
        <IconRowBuilder />
        <div class="relative mt-5">
            <span class="pointer-events-none absolute top-1/2 left-[0.85rem] -translate-y-1/2 text-subtle [&_svg]:size-4">
                <SearchIcon />
            </span>
            <input
                id="icon-search"
                type="search"
                placeholder={`Search ${ids.length} icons, e.g. laravel, database, jetbrains`}
                aria-label="Search icons"
                autocomplete="off"
                spellcheck={false}
                class={`${inputBase} peer h-11 pr-12 pl-10 text-[0.9375rem]`}
            />
            <kbd class={`${kbd} absolute top-1/2 right-3 -translate-y-1/2 text-muted-fg peer-focus:hidden peer-[:not(:placeholder-shown)]:hidden`}>/</kbd>
        </div>
        <div id="icon-groups">
            {categories.map((category) => (
                <section data-group class="mt-7">
                    <h3 class="mb-2 leading-[normal] text-[0.75rem] font-semibold tracking-[0.06em] text-subtle uppercase">
                        {category.name} <span class="ml-1 font-mono tracking-normal text-muted-fg">{category.ids.length}</span>
                    </h3>
                    <ul class="grid grid-cols-[repeat(auto-fill,minmax(5.75rem,1fr))] gap-1">
                        {category.ids.map((id) => (
                            <IconCell id={id} />
                        ))}
                    </ul>
                </section>
            ))}
        </div>
        <p id="icon-empty" hidden class="mt-7 text-[0.9375rem] text-muted-fg">
            No icons match. Missing one?{' '}
            <a href="https://github.com/mscode-pl/badges/issues" class="underline">
                Ask for it on GitHub
            </a>
            .
        </p>
        <div
            id="picker"
            data-empty
            aria-live="polite"
            class="sticky bottom-4 z-5 mt-6 flex items-center gap-4 rounded-[0.875rem] border border-input bg-ink-3 py-2.5 pr-2.5 pl-4 shadow-float transition duration-200 data-empty:hidden max-sm:flex-wrap [&.near]:pointer-events-none [&.near]:translate-y-2 [&.near]:opacity-0"
        >
            <span class="flex-none text-[0.875rem] text-muted-fg">
                <strong id="pick-count" class="font-semibold text-fg">
                    0
                </strong>{' '}
                picked
            </span>
            <span class="flex min-w-0 flex-1 items-center overflow-hidden">
                <img id="pick-img" alt="Your row" class="h-8 w-auto max-w-none" />
            </span>
            <span class="flex flex-none gap-1.5 max-sm:w-full">
                <button type="button" id="pick-copy" class={buttonClass({ small: true, primary: true, class: 'max-sm:flex-1' })}>
                    Copy HTML
                </button>
                <a href="#ib" class={buttonClass({ small: true, class: 'max-sm:flex-1' })}>
                    Edit row
                </a>
            </span>
        </div>
    </Card>
);

export function docsPage(origin: string): string {
    const ids = iconIds();
    return renderPage({
        origin,
        path: '/',
        title: 'MSCode Badges - badges and tech icons for your README',
        description: 'Static and live badges for npm, Packagist and GitHub, profile buttons and tech icon rows, in light and dark. Free, no sign-up.',
        script: '/docs.js',
        children: (
            <main class="page pt-8 pb-16 sm:pt-12 sm:pb-20">
                <Hero iconCount={ids.length} />
                <div class="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
                    <BadgeBuilder ids={ids} />
                    {groups.map((group, i) => (
                        <Card id={group.id} title={group.title} intro={group.intro} delay={160 + i * 60}>
                            <div class="mt-5 grid gap-5">
                                {group.examples.map((example) => (
                                    <Example origin={origin} example={example} />
                                ))}
                            </div>
                        </Card>
                    ))}
                    <Options />
                    <IconPicker ids={ids} />
                </div>
            </main>
        ),
    });
}
