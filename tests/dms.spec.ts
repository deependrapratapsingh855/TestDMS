import { expect, test } from '@playwright/test';

test('dashboard and module workspace render', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByRole('heading', { name: /Distributor Management Control Tower/i })).toBeVisible();
  await expect(page.getByText("Today's Sales")).toBeVisible();

  await page.goto('/modules/orders');
  await expect(page.getByRole('heading', { name: 'Order Management' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Import/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Export/i })).toBeVisible();
  await expect(page.getByText('Kanban')).toBeVisible();
});
