// Tests für Geld-Hilfen und Kategorien. Start: npm test
/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatEuro, parseEuroInput } from './money.ts';
import { DEFAULT_CATEGORIES } from './categories.ts';

test('formatEuro zeigt deutsche Schreibweise', () => {
  assert.equal(formatEuro(0), '0,00 €');
  assert.equal(formatEuro(5), '0,05 €');
  assert.equal(formatEuro(1250), '12,50 €');
  assert.equal(formatEuro(312000), '3.120,00 €');
  assert.equal(formatEuro(125050000), '1.250.500,00 €');
});

test('formatEuro zeigt negative Beträge mit Minus', () => {
  assert.equal(formatEuro(-1250), '-12,50 €');
});

test('parseEuroInput liest Komma- und Punkt-Eingaben', () => {
  assert.equal(parseEuroInput('12,5'), 1250);
  assert.equal(parseEuroInput('12.50'), 1250);
  assert.equal(parseEuroInput('12'), 1200);
  assert.equal(parseEuroInput('1.234,56'), 123456);
  assert.equal(parseEuroInput(' 3 100 '), 310000);
  assert.equal(parseEuroInput('0,99'), 99);
});

test('parseEuroInput lehnt ungültige Eingaben ab', () => {
  assert.equal(parseEuroInput(''), null);
  assert.equal(parseEuroInput('abc'), null);
  assert.equal(parseEuroInput('12,345'), null);
  assert.equal(parseEuroInput('-5'), null);
  assert.equal(parseEuroInput('1,2,3'), null);
});

test('Standard-Kategorien: Schlüssel eindeutig, genau ein Gehalt', () => {
  const keys = DEFAULT_CATEGORIES.map((c) => c.key);
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(DEFAULT_CATEGORIES.filter((c) => c.key === 'gehalt').length, 1);
  assert.equal(DEFAULT_CATEGORIES.filter((c) => c.kind === 'transfer').length, 1);
});
