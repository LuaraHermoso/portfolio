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

describe('Projects Section', () => {
  let main;

  beforeAll(() => {
    main = document.querySelector('main');
  });

  test('main section exists with container class', () => {
    expect(main).not.toBeNull();
    expect(main.classList.contains('container')).toBe(true);
  });

  test('has "Meus projetos" heading', () => {
    const h2 = main.querySelector('h2');
    expect(h2).not.toBeNull();
    expect(h2.textContent).toBe('Meus projetos');
  });

  test('has a Bootstrap row for project cards', () => {
    const row = main.querySelector('.row');
    expect(row).not.toBeNull();
  });

  test('contains exactly 3 project cards', () => {
    const cards = main.querySelectorAll('.card');
    expect(cards.length).toBe(3);
  });

  test('each card is in a col-md-4 column', () => {
    const cols = main.querySelectorAll('.col-md-4');
    expect(cols.length).toBe(3);
    cols.forEach((col) => {
      expect(col.querySelector('.card')).not.toBeNull();
    });
  });

  test('each card has an image with card-img-top class', () => {
    const cards = main.querySelectorAll('.card');
    cards.forEach((card) => {
      const img = card.querySelector('.card-img-top');
      expect(img).not.toBeNull();
      expect(img.getAttribute('src')).toBeTruthy();
    });
  });

  test('card images reference correct project files', () => {
    const images = main.querySelectorAll('.card-img-top');
    const srcs = Array.from(images).map((img) => img.getAttribute('src'));
    expect(srcs).toEqual([
      'img/projeto-1.png',
      'img/projeto-2.png',
      'img/projeto-3.png',
    ]);
  });

  test('each card has a card-body with title and text', () => {
    const cards = main.querySelectorAll('.card');
    cards.forEach((card) => {
      const body = card.querySelector('.card-body');
      expect(body).not.toBeNull();
      expect(body.querySelector('.card-title')).not.toBeNull();
      expect(body.querySelector('.card-text')).not.toBeNull();
    });
  });

  test('each card has a button that triggers a modal', () => {
    const buttons = main.querySelectorAll('button[data-bs-toggle="modal"]');
    expect(buttons.length).toBe(3);

    const targets = Array.from(buttons).map((btn) =>
      btn.getAttribute('data-bs-target')
    );
    expect(targets).toEqual(['#modal1', '#modal2', '#modal3']);
  });

  test('card buttons are styled as btn-link', () => {
    const buttons = main.querySelectorAll('button[data-bs-toggle="modal"]');
    buttons.forEach((btn) => {
      expect(btn.classList.contains('btn')).toBe(true);
      expect(btn.classList.contains('btn-link')).toBe(true);
    });
  });
});
