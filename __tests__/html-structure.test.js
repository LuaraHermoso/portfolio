/**
 * @jest-environment jsdom
 */
const fs = require('fs');
const path = require('path');

let document;

beforeAll(() => {
  const html = fs.readFileSync(path.resolve(__dirname, '..', 'index.html'), 'utf8');
  document = new DOMParser().parseFromString(html, 'text/html');
});

describe('HTML Document Structure', () => {
  test('has correct lang attribute (pt-br)', () => {
    expect(document.documentElement.getAttribute('lang')).toBe('pt-br');
  });

  test('has charset meta tag set to UTF-8', () => {
    const meta = document.querySelector('meta[charset]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('charset')).toBe('UTF-8');
  });

  test('has viewport meta tag for responsive design', () => {
    const meta = document.querySelector('meta[name="viewport"]');
    expect(meta).not.toBeNull();
    expect(meta.getAttribute('content')).toContain('width=device-width');
    expect(meta.getAttribute('content')).toContain('initial-scale=1.0');
  });

  test('has a title element', () => {
    const title = document.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent).toBe('Meu portfólio');
  });

  test('includes Bootstrap CSS', () => {
    const bootstrapLink = document.querySelector('link[href*="bootstrap"]');
    expect(bootstrapLink).not.toBeNull();
    expect(bootstrapLink.getAttribute('rel')).toBe('stylesheet');
  });

  test('includes Bootstrap Icons CSS', () => {
    const iconsLink = document.querySelector('link[href*="bootstrap-icons"]');
    expect(iconsLink).not.toBeNull();
  });

  test('includes custom style.css', () => {
    const customCSS = document.querySelector('link[href="style.css"]');
    expect(customCSS).not.toBeNull();
    expect(customCSS.getAttribute('rel')).toBe('stylesheet');
  });

  test('includes Bootstrap JS bundle at end of body', () => {
    const script = document.querySelector('script[src*="bootstrap.bundle"]');
    expect(script).not.toBeNull();
  });

  test('has correct semantic structure: header, main, footer', () => {
    expect(document.querySelector('header')).not.toBeNull();
    expect(document.querySelector('main')).not.toBeNull();
    expect(document.querySelector('footer')).not.toBeNull();
  });
});
