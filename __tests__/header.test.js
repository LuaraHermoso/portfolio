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

describe('Header / Hero Section', () => {
  let header;

  beforeAll(() => {
    header = document.querySelector('header');
  });

  test('header exists and has container class', () => {
    expect(header).not.toBeNull();
    expect(header.classList.contains('container')).toBe(true);
  });

  test('header is centered with text-center', () => {
    expect(header.classList.contains('text-center')).toBe(true);
  });

  test('profile image exists with correct attributes', () => {
    const img = header.querySelector('img');
    expect(img).not.toBeNull();
    expect(img.getAttribute('src')).toBe('img/avatar-perfil.png');
    expect(img.getAttribute('alt')).toBeTruthy();
    expect(img.classList.contains('rounded-circle')).toBe(true);
  });

  test('profile image has width and height set', () => {
    const img = header.querySelector('img');
    expect(img.getAttribute('width')).toBe('150');
    expect(img.getAttribute('height')).toBe('150');
  });

  test('has lead paragraph with name', () => {
    const lead = header.querySelector('.lead');
    expect(lead).not.toBeNull();
    expect(lead.textContent).toContain('Fernanda');
  });

  test('has main heading (h1)', () => {
    const h1 = header.querySelector('h1');
    expect(h1).not.toBeNull();
    expect(h1.textContent.length).toBeGreaterThan(0);
  });

  test('has description paragraph', () => {
    const paragraphs = header.querySelectorAll('p');
    const descriptionParagraph = Array.from(paragraphs).find(
      (p) => p.textContent.includes('Engenheira')
    );
    expect(descriptionParagraph).toBeDefined();
  });

  test('has exactly 4 skill badges', () => {
    const badges = header.querySelectorAll('.badge');
    expect(badges.length).toBe(4);
  });

  test('skill badges contain correct skills', () => {
    const badges = header.querySelectorAll('.badge');
    const skills = Array.from(badges).map((b) => b.textContent.trim());
    expect(skills).toEqual(['HTML', 'CSS', 'JavaScript', 'Scratch']);
  });

  test('skill badges use bg-secondary class', () => {
    const badges = header.querySelectorAll('.badge');
    badges.forEach((badge) => {
      expect(badge.classList.contains('bg-secondary')).toBe(true);
    });
  });
});
