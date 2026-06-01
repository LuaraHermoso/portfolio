/**
 * @jest-environment jsdom
 */
const fs = require('fs');
const path = require('path');

let cssContent;

beforeAll(() => {
  cssContent = fs.readFileSync(path.resolve(__dirname, '..', 'style.css'), 'utf8');
});

describe('CSS Custom Properties and Rules', () => {
  test('defines --cor-principal custom property', () => {
    expect(cssContent).toMatch(/--cor-principal\s*:\s*#6E859F/);
  });

  test('defines --cor-secundaria custom property', () => {
    expect(cssContent).toMatch(/--cor-secundaria\s*:\s*#284260/);
  });

  test('defines --cor-destaque custom property', () => {
    expect(cssContent).toMatch(/--cor-destaque\s*:\s*#C92BFC/);
  });

  test('custom properties are defined in :root', () => {
    expect(cssContent).toMatch(/:root\s*\{[^}]*--cor-principal/);
    expect(cssContent).toMatch(/:root\s*\{[^}]*--cor-secundaria/);
    expect(cssContent).toMatch(/:root\s*\{[^}]*--cor-destaque/);
  });

  test('body uses Chakra Petch font family', () => {
    expect(cssContent).toMatch(/font-family\s*:\s*['"]?Chakra Petch['"]?/);
  });

  test('body color uses var(--cor-principal)', () => {
    expect(cssContent).toMatch(/body\s*\{[^}]*color\s*:\s*var\(--cor-principal\)/s);
  });

  test('headings h1, h2, h5 use --cor-secundaria color', () => {
    expect(cssContent).toMatch(/h1\s*,\s*h2\s*,\s*h5\s*\{[^}]*color\s*:\s*var\(--cor-secundaria\)/s);
  });

  test('headings have font-weight 700', () => {
    expect(cssContent).toMatch(/h1\s*,\s*h2\s*,\s*h5\s*\{[^}]*font-weight\s*:\s*700/s);
  });

  test('.lead and .btn-link use --cor-destaque color', () => {
    expect(cssContent).toMatch(/\.lead\s*,\s*\.btn-link\s*\{[^}]*color\s*:\s*var\(--cor-destaque\)/s);
  });

  test('.lead and .btn-link have font-weight 700', () => {
    expect(cssContent).toMatch(/\.lead\s*,\s*\.btn-link\s*\{[^}]*font-weight\s*:\s*700/s);
  });

  test('imports Chakra Petch from Google Fonts', () => {
    expect(cssContent).toMatch(/@import url\(.*fonts\.googleapis\.com.*Chakra\+Petch.*\)/);
  });

  test('a hover uses --cor-destaque color', () => {
    expect(cssContent).toMatch(/a\s*:\s*hover\s*\{[^}]*color\s*:\s*var\(--cor-destaque\)/s);
  });

  test('a and .btn-link:hover use --cor-principal color', () => {
    expect(cssContent).toMatch(/a\s*,\s*\.btn-link\s*:\s*hover\s*\{[^}]*color\s*:\s*var\(--cor-principal\)/s);
  });
});
