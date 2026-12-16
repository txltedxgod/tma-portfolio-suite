import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import {
  I18N,
  resolveLang,
  resolveTheme,
  resolveRoute,
  translate,
  calculateMortgage,
  getFallbackWeather,
  words,
  miniTestQs,
  quizQs,
  orders
} from '../app.js';

const root = resolve(import.meta.dirname, '..');

describe('Localization & theme helpers', () => {
  it('resolves supported locales and falls back to en', () => {
    assert.equal(resolveLang(null, 'en'), 'en');
    assert.equal(resolveLang(null, 'uk'), 'uk');
    assert.equal(resolveLang(null, 'ua'), 'uk');
    assert.equal(resolveLang('ua', 'en'), 'uk');
    assert.equal(resolveLang('ru', 'ru'), 'en');
    assert.equal(resolveLang('de', 'fr'), 'en');
  });

  it('resolves light theme by default and accepts dark theme', () => {
    assert.equal(resolveTheme(null), 'light');
    assert.equal(resolveTheme('invalid'), 'light');
    assert.equal(resolveTheme('light'), 'light');
    assert.equal(resolveTheme('dark'), 'dark');
  });

  it('keeps identical non-empty i18n keys across en and uk', () => {
    const enKeys = Object.keys(I18N.en).sort();
    const ukKeys = Object.keys(I18N.uk).sort();
    assert.deepEqual(ukKeys, enKeys);
    for (const k of enKeys) {
      assert.equal(typeof I18N.en[k], 'string');
      assert.ok(I18N.en[k].length > 0, `Empty en key: ${k}`);
      assert.equal(typeof I18N.uk[k], 'string');
      assert.ok(I18N.uk[k].length > 0, `Empty uk key: ${k}`);
    }
    assert.equal(translate('en', 'splashWord'), 'Welcome');
    assert.equal(translate('uk', 'splashWord'), 'Вітаю');
  });

  it('contains bilingual quiz questions, language words, and clean P2P orders', () => {
    assert.ok(words.length >= 7);
    for (const [word, uk, en] of words) {
      assert.ok(word && uk && en);
    }
    for (const item of miniTestQs) {
      assert.equal(item.a.en.length, 4);
      assert.equal(item.a.uk.length, 4);
      assert.ok(item.ok >= 0 && item.ok < 4);
    }
    for (const item of quizQs) {
      assert.ok(item.q.en && item.q.uk);
      assert.equal(item.a.en.length, 4);
      assert.equal(item.a.uk.length, 4);
      assert.ok(item.ok >= 0 && item.ok < 4);
    }
    assert.ok(orders.some(o => o.side === 'buy'));
    assert.ok(orders.some(o => o.side === 'sell'));
  });
});

describe('Routing & domain calculators', () => {
  it('resolves query, hash, and pathname routes with home fallback', () => {
    assert.equal(resolveRoute({ search: '?app=crypto' }), '/crypto');
    assert.equal(resolveRoute({ hash: '#/quiz' }), '/quiz');
    assert.equal(resolveRoute({ pathname: '/tma-portfolio-suite/weather' }), '/weather');
    assert.equal(resolveRoute({ pathname: '/meditation/' }), '/meditation');
    assert.equal(resolveRoute({ pathname: '/unknown-page' }), '/');
  });

  it('computes mortgage payment and rental yield', () => {
    const res = calculateMortgage({
      price: 1000000,
      downPct: 20,
      ratePct: 6,
      termYears: 20,
      rentEst: 5000
    });
    assert.equal(res.downAmount, 200000);
    assert.equal(res.loanAmount, 800000);
    assert.ok(Math.abs(res.monthlyPay - 5731.45) < 1);
    assert.equal(res.grossYield, 6);
  });

  it('produces deterministic fallback weather in en and uk', () => {
    const enWx = getFallbackWeather('Kyiv', 'en');
    const ukWx = getFallbackWeather('Kyiv', 'uk');
    assert.equal(enWx.hourly.length, 24);
    assert.equal(enWx.week.length, 7);
    assert.equal(enWx.temp, ukWx.temp);
    assert.notEqual(enWx.week[0].day, ukWx.week[0].day);
  });
});

describe('Static HTML & CSS compliance', () => {
  for (const file of ['index.html', '404.html']) {
    it(`${file} has light-first EN/UK setup, splash, theme toggle, and no RU/UA buttons`, () => {
      const html = readFileSync(resolve(root, file), 'utf8');
      assert.match(html, /<html lang="en" data-theme="light">/);
      assert.match(html, /id="splash"/);
      assert.match(html, /id="theme-toggle"/);
      assert.match(html, /data-lang="en"/);
      assert.match(html, /data-lang="uk"/);
      assert.doesNotMatch(html, /data-lang="ru"/);
      assert.doesNotMatch(html, /data-lang="ua"/);
      assert.doesNotMatch(html, /[ыэъёЫЭЪЁ]/);
    });
  }

  it('styles.css supports light/dark themes, safe-area-insets, and reduced motion', () => {
    const css = readFileSync(resolve(root, 'styles.css'), 'utf8');
    assert.match(css, /\[data-theme="light"\]/);
    assert.match(css, /\[data-theme="dark"\]/);
    assert.match(css, /env\(safe-area-inset-top/);
    assert.match(css, /env\(safe-area-inset-right/);
    assert.match(css, /env\(safe-area-inset-bottom/);
    assert.match(css, /env\(safe-area-inset-left/);
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
  });
});
