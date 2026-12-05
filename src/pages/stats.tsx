import type { Fetcher } from '../adapters/types';
import { loadUsage, type Count, type UsageEnv } from '../usage';
import { renderPage } from './layout';
import { Card } from './ui';

const days = 30;
const sourceNames: Record<string, string> = { github: 'GitHub READMEs', direct: 'No referrer' };

const format = (n: number) => n.toLocaleString('en-US');
const percent = (part: number, whole: number) => (whole ? (part / whole) * 100 : 0);

function lastDays(perDay: Count[], now: Date): Count[] {
    const hits = new Map(perDay.map((row) => [row.key.slice(0, 10), row.hits]));
    return Array.from({ length: days }, (_, i) => {
        const day = new Date(now.getTime() - (days - 1 - i) * 86_400_000).toISOString().slice(0, 10);
        return { key: day, hits: hits.get(day) ?? 0 };
    });
}

const Tile = ({ label, value }: { label: string; value: string }) => (
    <div>
        <dt class="text-[0.75rem] font-medium tracking-[0.06em] text-subtle uppercase">{label}</dt>
        <dd class="mt-1 font-heading text-[1.75rem] leading-[1.1] font-semibold tabular-nums">{value}</dd>
    </div>
);

const DayChart = ({ series }: { series: Count[] }) => {
    const peak = Math.max(1, ...series.map((day) => day.hits));
    return (
        <>
            <ol class="mt-6 flex h-36 items-end gap-0.5 border-b border-input" aria-label="Badges served per day">
                {series.map((day) => {
                    const label = `${day.key}: ${format(day.hits)}`;
                    return (
                        <li title={label} class="group relative flex h-full flex-1 items-end">
                            <span class="h-[max(var(--h),1px)] w-full rounded-t bg-brand transition-colors group-hover:bg-brand-soft" style={`--h: ${percent(day.hits, peak).toFixed(1)}%`}></span>
                            <span class="sr-only">{label}</span>
                        </li>
                    );
                })}
            </ol>
            <div class="mt-1.5 flex justify-between font-mono text-[0.75rem] text-subtle" aria-hidden="true">
                <span>{series[0]!.key}</span>
                <span>{series.at(-1)!.key}</span>
            </div>
        </>
    );
};

const BarList = ({ rows, name = (key) => key || 'Unknown' }: { rows: Count[]; name?: (key: string) => string }) => {
    if (!rows.length) return <p class="mt-7 text-[0.9375rem] text-muted-fg">No data yet.</p>;
    const max = rows[0]!.hits;
    return (
        <ol class="mt-5 grid gap-2.5">
            {rows.map((row) => (
                <li class="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 text-[0.875rem]">
                    <span class="truncate" title={name(row.key)}>
                        {name(row.key)}
                    </span>
                    <span class="text-muted-fg tabular-nums">{format(row.hits)}</span>
                    <span class="col-span-full h-1 rounded bg-muted">
                        <span class="block h-full w-(--w) rounded bg-brand" style={`--w: ${percent(row.hits, max).toFixed(1)}%`}></span>
                    </span>
                </li>
            ))}
        </ol>
    );
};

export async function statsPage(origin: string, env: UsageEnv, fetcher: Fetcher, now = new Date()): Promise<string> {
    const usage = await loadUsage(env, fetcher, days, new URL(origin).hostname);
    const series = lastDays(usage.perDay, now);
    const total = series.reduce((sum, day) => sum + day.hits, 0);
    const github = usage.sources.find((row) => row.key === 'github')?.hits ?? 0;

    return renderPage({
        origin,
        path: '/stats',
        title: 'Usage - MSCode Badges',
        description: `How many badges MSCode Badges served in the last ${days} days, and where.`,
        children: (
            <main class="page pt-8 pb-16 sm:pt-12 sm:pb-20">
                <div class="rise">
                    <h1 class="text-[2.15rem] leading-[1.08] font-semibold tracking-[-0.025em] sm:text-[2.85rem] [&>span]:block">
                        <span>Usage</span>
                        <span class="text-gradient">last {days} days</span>
                    </h1>
                    <p class="mt-4 max-w-xl text-base leading-[1.65] text-muted-fg">
                        Every badge and icon row served, counted without cookies or IP addresses and refreshed every 10 minutes. GitHub and browsers cache images, so these are fetches, not page
                        views.
                    </p>
                </div>
                <div class="rise mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 [--delay:120ms] lg:grid-cols-2">
                    <Card id="per-day" title="Per day" wide>
                        <dl class="mt-5 grid grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-4">
                            <Tile label="Served" value={format(total)} />
                            <Tile label="From GitHub" value={`${Math.round(percent(github, total))}%`} />
                            <Tile label="Busiest day" value={format(Math.max(0, ...series.map((day) => day.hits)))} />
                        </dl>
                        <DayChart series={series} />
                    </Card>
                    <Card id="sources" title="Where from" intro="GitHub hides the page, so its READMEs show as one source.">
                        <BarList rows={usage.sources} name={(key) => sourceNames[key] ?? key} />
                    </Card>
                    <Card id="kinds" title="Badge types" intro="The first part of the path.">
                        <BarList rows={usage.kinds} />
                    </Card>
                    <Card id="badges" title="Most fetched" intro="Package, repository and icon-row badges. Text badges and profile counters stay private.">
                        <BarList rows={usage.badges} />
                    </Card>
                    <Card id="countries" title="Countries" intro="Where the request came from, which for GitHub is its image proxy.">
                        <BarList rows={usage.countries} />
                    </Card>
                </div>
            </main>
        ),
    });
}
