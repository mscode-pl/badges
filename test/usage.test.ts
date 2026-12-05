import { describe, expect, it } from 'vitest';
import { statsPage } from '../src/pages/stats';
import { describeHit, trackUsage, usageSource } from '../src/usage';

const req = (path: string, headers: Record<string, string> = {}) => new Request(`https://badges.mscode.pl${path}`, { headers });

describe('usage tracking', () => {
    it('names the source of a request', () => {
        expect(usageSource(req('/', { 'user-agent': 'github-camo (876de43e)' }))).toBe('github');
        expect(usageSource(req('/', { referer: 'https://www.npmjs.com/package/x' }))).toBe('www.npmjs.com');
        expect(usageSource(req('/', { referer: 'not a url' }))).toBe('unknown');
        expect(usageSource(req('/'))).toBe('direct');
    });

    it('keeps the full path of package and repository badges', () => {
        expect(describeHit(req('/github/stars/mscode-pl/badges.svg'), 200)).toEqual({
            endpoint: 'github',
            kind: 'github/stars',
            path: '/github/stars/mscode-pl/badges.svg',
            source: 'direct',
            country: '',
            status: '200',
        });
    });

    it('keeps icon lists but drops free text and user names', () => {
        expect(describeHit(req('/icons?i=react,ts&theme=dark'), 200)).toMatchObject({ kind: 'icons', path: '/icons?i=react,ts' });
        expect(describeHit(req('/badge/node/22+'), 200)).toMatchObject({ kind: 'badge', path: '/badge' });
        expect(describeHit(req('/views/someone'), 200)).toMatchObject({ kind: 'views', path: '/views' });
        expect(describeHit(req('/'), 200)).toMatchObject({ endpoint: 'docs', path: '/' });
    });

    it('writes the hit as one data point in column order', () => {
        const points: AnalyticsEngineDataPoint[] = [];
        trackUsage({ writeDataPoint: (point) => point && points.push(point) }, req('/npm/v/x', { 'user-agent': 'github-camo' }), 404);
        expect(points).toEqual([{ indexes: ['npm'], blobs: ['npm', 'npm/v', '/npm/v/x', 'github', '', '404'], doubles: [1] }]);
    });

    it('skips tracking without the binding', () => {
        expect(() => trackUsage(undefined, req('/'), 200)).not.toThrow();
    });
});

describe('stats page', () => {
    const env = { STATS_ACCOUNT_ID: 'acc', STATS_TOKEN: 'tok' };
    const rows: Record<string, { key: string; hits: string }[]> = {
        toStartOfDay: [
            { key: '2026-12-04 00:00:00', hits: '30' },
            { key: '2026-12-05 00:00:00', hits: '10' },
        ],
        blob4: [
            { key: 'github', hits: '30' },
            { key: 'direct', hits: '10' },
        ],
        blob2: [{ key: 'github/stars', hits: '40' }],
        blob3: [{ key: '/github/stars/<b>', hits: '40' }],
        blob5: [],
    };
    const queries: string[] = [];
    const fetcher = async (url: string, init?: RequestInit) => {
        expect(url).toBe('https://api.cloudflare.com/client/v4/accounts/acc/analytics_engine/sql');
        expect((init?.headers as Record<string, string>).authorization).toBe('Bearer tok');
        const sql = String(init?.body);
        queries.push(sql);
        const key = Object.keys(rows).find((k) => sql.startsWith(`SELECT ${k}`))!;
        return Response.json({ data: rows[key] });
    };

    it('shows totals, sources and escaped paths', async () => {
        const html = await statsPage('https://badges.mscode.pl', env, fetcher, new Date('2026-12-05T12:00:00Z'));
        expect(html).toMatch(/>40<\/dd>/);
        expect(html).toMatch(/>75%<\/dd>/);
        expect(html).toContain('GitHub READMEs');
        expect(html).toContain('/github/stars/&lt;b&gt;');
        expect(html).not.toContain('/github/stars/<b>');
        expect(html).toContain('title="2026-12-04: 30"');
        expect(html).toContain('No data yet.');
    });

    it('counts only served badges and lists only public paths', () => {
        for (const sql of queries) expect(sql).toContain("blob6 = '200' AND blob1 NOT IN ('docs', 'stats') AND blob4 != 'badges.mscode.pl'");
        expect(queries.find((sql) => sql.startsWith('SELECT blob3'))).toContain("blob1 IN ('npm', 'packagist', 'github', 'icons')");
    });

    it('refuses to render without credentials', async () => {
        await expect(statsPage('https://badges.mscode.pl', {}, fetcher)).rejects.toThrow('not configured');
    });
});
