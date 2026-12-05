import type { Child } from 'hono/jsx';

type Props<T = object> = T & { children?: Child; class?: string };

const cx = (...classes: (string | false | undefined)[]) => classes.filter(Boolean).join(' ');

export const ArrowIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" />
    </svg>
);

export const CopyIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="9" y="9" width="12" height="12" rx="2.5" />
        <path d="M15 9V5.5A2.5 2.5 0 0 0 12.5 3h-7A2.5 2.5 0 0 0 3 5.5v7A2.5 2.5 0 0 0 5.5 15H9" />
    </svg>
);

export const SearchIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
    </svg>
);

const button =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap border border-input bg-raised font-medium text-fg no-underline shadow-highlight cursor-pointer transition-[translate,background-color,border-color] duration-200 hover:-translate-y-px hover:border-white/16 hover:bg-raised-hover active:translate-y-px data-done:border-ok/60 [&_svg]:size-4 [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-translate-y-0.5';

export const buttonClass = (opts: { primary?: boolean; small?: boolean; class?: string } = {}) =>
    cx(
        button,
        opts.small ? 'h-[1.875rem] rounded-[0.6rem] px-[0.65rem] text-[0.8125rem]' : 'h-9 rounded-xl px-[0.85rem] text-[0.875rem]',
        opts.primary && 'btn-shine',
        opts.class,
    );

export const Code = ({ children }: Props) => <code class="rounded-[0.3rem] border border-border bg-accent px-[0.3rem] py-[0.05rem] text-fg">{children}</code>;

export const Eyebrow = ({ children, class: extra, id }: Props<{ id?: string }>) => (
    <p id={id} class={cx('mb-2 text-[0.75rem] font-medium tracking-[0.06em] text-subtle uppercase', extra)}>
        {children}
    </p>
);

export const Intro = ({ children }: Props) => <p class="mt-3 text-[0.9375rem] text-muted-fg">{children}</p>;

export const Card = ({ id, title, intro, wide, delay, children }: Props<{ id: string; title: string; intro?: Child; wide?: boolean; delay?: number }>) => (
    <section
        id={id}
        aria-labelledby={`${id}-title`}
        class={cx('min-w-0 rounded-2xl border border-border bg-ink-2 p-6 shadow-highlight sm:p-7', wide && 'lg:col-span-full', delay !== undefined && 'rise')}
        style={delay !== undefined ? `--delay: ${delay}ms` : undefined}
    >
        <h2 id={`${id}-title`} class="text-lg leading-none font-semibold">
            {title}
        </h2>
        {intro && <Intro>{intro}</Intro>}
        {children}
    </section>
);

export const Stage = ({ dark, light, class: extra, id }: Props<{ dark: Child; light: Child; id?: string }>) => (
    <div id={id} class={cx('group/stage mb-2 grid grid-cols-2 overflow-hidden rounded-xl border border-input', extra)}>
        <span class="flex min-h-14 items-center justify-center bg-ink p-3 group-data-[theme=light]/stage:hidden">{dark}</span>
        <span class="flex min-h-14 items-center justify-center bg-paper p-3 group-data-[theme=color]/stage:hidden group-data-[theme=dark]/stage:hidden">{light}</span>
    </div>
);

export const CopyRow = ({ text, id, label }: { text?: string; id?: string; label: string }) => (
    <div class="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-input bg-muted py-1.5 pr-1.5 pl-3.5">
        <code id={id && `${id}-text`} class="min-w-0 truncate text-[0.8125rem]">
            {text}
        </code>
        <button
            type="button"
            id={id}
            data-copy={text}
            aria-label={`Copy ${label}`}
            title="Copy"
            class="flex size-8 flex-none cursor-pointer items-center justify-center rounded-lg text-muted-fg transition-colors hover:bg-accent hover:text-fg data-done:text-ok [&_svg]:size-4"
        >
            <CopyIcon />
        </button>
    </div>
);

export const fieldLabel = 'text-[0.8125rem] font-medium text-muted-fg';

export const inputBase =
    'w-full rounded-xl border border-input bg-muted text-fg transition placeholder:text-subtle hover:border-white/16 focus:border-brand focus:ring-3 focus:ring-brand/20 focus:outline-none';

export const inputClass = `${inputBase} h-[2.375rem] px-3 text-[0.875rem]`;

export const Field = ({ label, htmlFor, class: extra, children }: Props<{ label: string; htmlFor?: string }>) => (
    <div class={cx('grid min-w-0 content-start gap-1.5', extra)}>
        <label for={htmlFor} class={fieldLabel}>
            {label}
        </label>
        {children}
    </div>
);

export const Segmented = ({ legend, name, options, checked, id, class: extra }: Props<{ legend: string; name: string; options: [string, string][]; checked: string; id?: string }>) => (
    <fieldset class={cx('grid min-w-0 content-start gap-1.5', extra)}>
        <legend class={cx(fieldLabel, 'mb-1.5')}>{legend}</legend>
        <div id={id} class="inline-flex gap-[0.1875rem] justify-self-start rounded-xl border border-input bg-muted p-[0.1875rem]">
            {options.map(([value, label]) => (
                <label class="relative">
                    <input type="radio" name={name} value={value} checked={value === checked} class="peer absolute inset-0 m-0 cursor-pointer opacity-0" />
                    <span class="block rounded-[0.55rem] px-3 py-[0.3rem] text-[0.8125rem] font-medium text-muted-fg transition-colors peer-checked:bg-raised-active peer-checked:text-fg peer-checked:shadow-highlight peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-brand">
                        {label}
                    </span>
                </label>
            ))}
        </div>
    </fieldset>
);
