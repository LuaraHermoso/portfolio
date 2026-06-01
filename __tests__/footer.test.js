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

describe('Footer', () => {
  let footer;

  beforeAll(() => {
    footer = document.querySelector('footer');
  });

  test('footer exists with container class', () => {
    expect(footer).not.toBeNull();
    expect(footer.classList.contains('container')).toBe(true);
  });

  test('footer has vertical padding (py-5)', () => {
    expect(footer.classList.contains('py-5')).toBe(true);
  });

  test('has "Entre em contato" heading', () => {
    const h2 = footer.querySelector('h2');
    expect(h2).not.toBeNull();
    expect(h2.textContent).toBe('Entre em contato');
  });

  test('has GitHub icon', () => {
    const icon = footer.querySelector('.bi-github');
    expect(icon).not.toBeNull();
  });

  test('has GitHub link with correct URL', () => {
    const link = footer.querySelector('a[href*="github.com"]');
    expect(link).not.toBeNull();
    expect(link.getAttribute('href')).toBe('https://github.com/femascheti');
    expect(link.textContent.trim()).toBe('GitHub');
  });

  test('has copyright notice', () => {
    const copyright = footer.querySelector('.text-center');
    expect(copyright).not.toBeNull();
    expect(copyright.textContent).toContain('Copyright 2024');
    expect(copyright.textContent).toContain('Fernanda Mascheti');
  });
});
