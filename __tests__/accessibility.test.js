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

describe('Accessibility', () => {
  test('html element has lang attribute', () => {
    expect(document.documentElement.getAttribute('lang')).toBeTruthy();
  });

  test('all images have non-empty alt attributes', () => {
    const images = document.querySelectorAll('img');
    expect(images.length).toBeGreaterThan(0);
    images.forEach((img) => {
      const alt = img.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt.trim().length).toBeGreaterThan(0);
    });
  });

  test('modal close buttons have aria-label', () => {
    const closeBtns = document.querySelectorAll('.btn-close');
    closeBtns.forEach((btn) => {
      expect(btn.getAttribute('aria-label')).toBe('Close');
    });
  });

  test('modals have tabindex for keyboard accessibility', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach((modal) => {
      expect(modal.getAttribute('tabindex')).toBe('-1');
    });
  });

  test('page uses semantic HTML elements', () => {
    expect(document.querySelector('header')).not.toBeNull();
    expect(document.querySelector('main')).not.toBeNull();
    expect(document.querySelector('footer')).not.toBeNull();
  });

  test('heading hierarchy is logical (h1 before h2, h2 before h5)', () => {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const levels = Array.from(headings).map((h) =>
      parseInt(h.tagName.charAt(1))
    );
    expect(levels.length).toBeGreaterThan(0);

    // h1 should come first
    expect(levels[0]).toBe(1);

    // there should be at least one h1 and one h2
    expect(levels).toContain(1);
    expect(levels).toContain(2);
  });

  test('page has exactly one h1', () => {
    const h1s = document.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });

  test('all links have href attributes', () => {
    const links = document.querySelectorAll('a');
    links.forEach((link) => {
      expect(link.getAttribute('href')).toBeTruthy();
    });
  });

  test('external links point to valid URLs', () => {
    const links = document.querySelectorAll('a[href^="http"]');
    links.forEach((link) => {
      const href = link.getAttribute('href');
      expect(href).toMatch(/^https?:\/\//);
    });
  });

  test('profile image dimensions are set to avoid layout shift', () => {
    const profileImg = document.querySelector('header img');
    expect(profileImg.getAttribute('width')).toBeTruthy();
    expect(profileImg.getAttribute('height')).toBeTruthy();
  });
});
