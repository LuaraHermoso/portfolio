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

describe('Modals', () => {
  test('page contains exactly 3 modals', () => {
    const modals = document.querySelectorAll('.modal');
    expect(modals.length).toBe(3);
  });

  test('modals have correct IDs', () => {
    const ids = ['modal1', 'modal2', 'modal3'];
    ids.forEach((id) => {
      const modal = document.getElementById(id);
      expect(modal).not.toBeNull();
      expect(modal.classList.contains('modal')).toBe(true);
    });
  });

  test('each modal has tabindex="-1"', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach((modal) => {
      expect(modal.getAttribute('tabindex')).toBe('-1');
    });
  });

  test('each modal has modal-dialog and modal-content', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach((modal) => {
      expect(modal.querySelector('.modal-dialog')).not.toBeNull();
      expect(modal.querySelector('.modal-content')).not.toBeNull();
    });
  });

  test('each modal has a header with title and close button', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach((modal) => {
      const header = modal.querySelector('.modal-header');
      expect(header).not.toBeNull();
      expect(header.querySelector('.modal-title')).not.toBeNull();
      const closeBtn = header.querySelector('.btn-close');
      expect(closeBtn).not.toBeNull();
      expect(closeBtn.getAttribute('data-bs-dismiss')).toBe('modal');
      expect(closeBtn.getAttribute('aria-label')).toBe('Close');
    });
  });

  test('each modal has a body with descriptive text', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach((modal) => {
      const body = modal.querySelector('.modal-body');
      expect(body).not.toBeNull();
      const paragraphs = body.querySelectorAll('p');
      expect(paragraphs.length).toBeGreaterThan(0);
    });
  });

  test('each modal body contains a project image', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach((modal) => {
      const img = modal.querySelector('.modal-body img');
      expect(img).not.toBeNull();
      expect(img.classList.contains('img-fluid')).toBe(true);
      expect(img.classList.contains('w-100')).toBe(true);
    });
  });

  test('each modal has a footer with links', () => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach((modal) => {
      const footer = modal.querySelector('.modal-footer');
      expect(footer).not.toBeNull();
      const links = footer.querySelectorAll('a');
      expect(links.length).toBeGreaterThan(0);
    });
  });

  test('modal 1 footer has live project and code links', () => {
    const modal = document.getElementById('modal1');
    const links = modal.querySelectorAll('.modal-footer a');
    expect(links.length).toBe(2);
    expect(links[0].getAttribute('href')).toBe(
      'https://femascheti.github.io/minhas-leituras/'
    );
    expect(links[1].getAttribute('href')).toBe(
      'https://github.com/femascheti/minhas-leituras'
    );
  });

  test('modal 2 footer has live project and code links', () => {
    const modal = document.getElementById('modal2');
    const links = modal.querySelectorAll('.modal-footer a');
    expect(links.length).toBe(2);
    expect(links[0].getAttribute('href')).toContain(
      'femascheti.github.io'
    );
    expect(links[1].getAttribute('href')).toContain(
      'github.com/femascheti'
    );
  });

  test('modal 3 footer has a Scratch project link', () => {
    const modal = document.getElementById('modal3');
    const links = modal.querySelectorAll('.modal-footer a');
    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toContain('scratch.mit.edu');
  });
});
