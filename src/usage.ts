import type { Fetcher } from './adapters/types';

export interface UsageEnv {
    USAGE?: AnalyticsEngineDataset;
    STATS_ACCOUNT_ID?: string;
    STATS_TOKEN?: string;
}

export interface Hit {
    endpoint: string;
    kind: string;
    path: string;
    source: string;
    country: string;
    status: string;
}

export interface Count {
    key: string;
    hits: number;
}

export interface Usage {
    perDay: Count[];
    sources: Count[];
    kinds: Count[];
    badges: Count[];
    countries: Count[];
}

const columns: Record<keyof Hit, string> = { endpoint: 'blob1', kind: 'blob2', path: 'blob3', source: 'blob4', country: 'blob5', status: 'blob6' };
const projects = ['npm', 'packagist', 'github'];
const list = (values: string[]) => values.map((v) => `'${v}'`).join(', ');

export function usageSource(request: Request): string {
    // GitHub serves README images through its camo proxy, which sends no Referer.
    if (request.headers.get('user-agent')?.includes('github-camo')) return 'github';
    const referer = request.headers.get('referer');
    if (!referer) return 'direct';
    try {
        return new URL(referer).hostname;
    } catch {
        return 'unknown';
    }
}

export function describeHit(request: Request, status: number): Hit {
    const url = new URL(request.url);
    const parts = url.pathname.replace(/\.svg$/, '').split('/').filter(Boolean);
    const endpoint = (parts[0] ?? 'docs').slice(0, 64);
    const project = projects.includes(endpoint);

    let path = `/${parts[0] ?? ''}`;
    if (project) path = url.pathname.slice(0, 512);
    if (endpoint === 'icons') path = `/icons?i=${url.searchParams.get('i') ?? ''}`.slice(0, 512);

    return {
        endpoint,
        kind: project ? parts.slice(0, 2).join('/') : endpoint,
        path,
        source: usageSource(request),
        country: (request.cf as { country?: string } | undefined)?.country ?? '',
        status: String(status),
    };
}

export function trackUsage(dataset: AnalyticsEngineDataset | undefined, request: Request, status: number): void {
    const hit = describeHit(request, status);
    dataset?.writeDataPoint({
        indexes: [hit.endpoint],
        blobs: (Object.keys(columns) as (keyof Hit)[]).map((key) => hit[key]),
        doubles: [1],
    });
}

export async function loadUsage(env: UsageEnv, fetcher: Fetcher, days: number, ownHost: string): Promise<Usage> {
    if (!env.STATS_ACCOUNT_ID || !env.STATS_TOKEN) throw new Error('stats are not configured');
    const c = columns;
    const served = `timestamp > NOW() - INTERVAL '${days}' DAY AND ${c.status} = '200' AND ${c.endpoint} NOT IN ('docs', 'stats') AND ${c.source} != '${ownHost}'`;

    const query = async (sql: string): Promise<Count[]> => {
        const res = await fetcher(`https://api.cloudflare.com/client/v4/accounts/${env.STATS_ACCOUNT_ID}/analytics_engine/sql`, {
            method: 'POST',
            headers: { authorization: `Bearer ${env.STATS_TOKEN}` },
            body: `${sql} FORMAT JSON`,
        });
        if (!res.ok) throw new Error(`analytics ${res.status}: ${await res.text()}`);
        const { data } = (await res.json()) as { data: { key: string; hits: string }[] };
        return data.map((row) => ({ key: row.key, hits: Number(row.hits) }));
    };
    const top = (column: keyof Hit, limit: number, filter?: string) =>
        query(`SELECT ${c[column]} AS key, SUM(_sample_interval) AS hits FROM badges_usage WHERE ${[served, filter].filter(Boolean).join(' AND ')} GROUP BY key ORDER BY hits DESC LIMIT ${limit}`);

    const [perDay, sources, kinds, badges, countries] = await Promise.all([
        query(`SELECT toStartOfDay(timestamp) AS key, SUM(_sample_interval) AS hits FROM badges_usage WHERE ${served} GROUP BY key ORDER BY key LIMIT ${days + 1}`),
        top('source', 8),
        top('kind', 10, `(${c.kind} = ${c.endpoint} OR ${c.endpoint} IN (${list(projects)}))`),
        top('path', 10, `${c.endpoint} IN (${list([...projects, 'icons'])})`),
        top('country', 10),
    ]);
    return { perDay, sources, kinds, badges, countries };
}
