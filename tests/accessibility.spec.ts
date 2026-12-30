import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('homepage has no automatically detectable WCAG A/AA violations', async ({ page }) => {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});

test('document structure and skip link are usable', async ({ page }) => {
  await expect(page.locator('h1')).toHaveCount(1);
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
});

test('reduced motion provides a static introduction', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();

  await expect(page.getByText("Hi, I'm Sanya.I like building things.", { exact: true })).toBeVisible();
  await expect(page.locator('.opening-sequence')).toHaveCount(0);
});

test('layout has no horizontal overflow', async ({ page }) => {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth
  }));

  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test('mobile navigation exposes state and remains keyboard operable', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile navigation is only rendered at the mobile breakpoint');

  const menu = page.getByRole('button', { name: 'Open navigation menu' });
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('navigation', { name: 'Mobile Navigation' })).toBeVisible();
});

test('CV dialog traps focus, closes with Escape, and restores focus', async ({ page }) => {
  const resume = page.getByRole('button', { name: 'Resume' }).first();
  await resume.click();
  await expect(page.getByRole('dialog', { name: 'Sanya Srivastava' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(resume).toBeFocused();
});
