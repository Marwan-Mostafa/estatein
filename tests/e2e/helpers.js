import AxeBuilder from '@axe-core/playwright';
import { expect } from '@playwright/test';

export const WIDTHS = [320, 390, 768, 1024, 1440, 1920];

/**
 * Fails the test on anything the app logs as an error, such as a React warning.
 * @param {{ except?: string }} [options] `except` is a message the test causes on purpose
 */
export function failOnPageErrors(page, { except } = {}) {
  page.on('pageerror', (error) => {
    throw error;
  });
  page.on('console', (message) => {
    if (message.type() !== 'error' || (except && message.text().includes(except))) return;
    throw new Error(message.text());
  });
}

export async function expectNoAxeViolations(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  const summary = violations.map(({ id, nodes }) => ({ id, targets: nodes.map((n) => n.target) }));
  expect(summary).toEqual([]);
}

export async function expectNoSidewaysScroll(page) {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `overflow at ${width}px`).toBe(0);
  }
}
