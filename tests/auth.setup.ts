import { test as setup, expect } from '@playwright/test'; 
 
const authFile = 'playwright/.auth/user.json'; 
 
setup('log in and save the session', async ({ page }) => { 
  await page.goto('/'); 
  await page.getByPlaceholder('Username').fill(process.env.SAUCE_USER!); 
  await page.getByPlaceholder('Password').fill(process.env.SAUCE_PASSWORD!); 
  await page.getByRole('button', { name: 'Login' }).click(); 
  await expect(page).toHaveURL(/inventory/); 
 
  await page.context().storageState({ path: 'playwright/.auth/user.json' }); 
})