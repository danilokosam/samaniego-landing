import { describe, expect, it } from 'vitest';
import { news } from '@data/news';
import { NEWS_CATEGORIES, formatNewsDate, getSortedNews } from '@lib/news';

describe('datos de noticias', () => {
  it('hay 20 noticias', () => {
    expect(news).toHaveLength(20);
  });

  it('los slugs son únicos y en kebab-case', () => {
    const slugs = news.map((n) => n.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(news.map((n) => [n.slug, n] as const))('%s tiene datos válidos', (_, item) => {
    expect(item.title.trim().length).toBeGreaterThan(10);
    expect(item.description.length).toBeGreaterThanOrEqual(80);
    expect(item.description.length).toBeLessThanOrEqual(280);
    expect(NEWS_CATEGORIES).toContain(item.category);
    expect(item.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Number.isNaN(Date.parse(item.date))).toBe(false);
  });
});

describe('getSortedNews', () => {
  it('ordena de la más reciente a la más antigua', () => {
    const dates = getSortedNews().map((n) => n.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('no muta el array original', () => {
    const before = news.map((n) => n.slug);
    getSortedNews();
    expect(news.map((n) => n.slug)).toEqual(before);
  });
});

describe('formatNewsDate', () => {
  it('formatea en español sin desfase de zona horaria', () => {
    expect(formatNewsDate('2026-11-20')).toBe('20 de noviembre de 2026');
    expect(formatNewsDate('2026-01-01')).toBe('1 de enero de 2026');
  });
});
