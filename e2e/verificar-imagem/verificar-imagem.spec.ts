import { test, expect } from '@playwright/test';

test.describe('Verificação de imagem', () => {
  test('Espera fixa com waitForTimeout antes de validar imagem', async ({
    page,
  }) => {
    await page.goto('/');

    // espera fixa de 2 segundos
    await page.waitForTimeout(2000);

    const imagem = page.locator('img[alt="me"]');
    await expect(imagem).toBeVisible();
    await expect(imagem).toHaveAttribute(
      'src',
      '/static/media/me-about-removebg-preview.cf8f84cb54c3b43c887f.png',
    );
  });

  test('Espera até imagem ficar visível com locator.waitFor', async ({
    page,
  }) => {
    await page.goto('/');

    const imagem = page.locator('img[alt="me"]');

    // espera até 5 segundos até a imagem ficar visível
    await imagem.waitFor({ state: 'visible', timeout: 5000 });

    await expect(imagem).toBeVisible();
    await expect(imagem).toHaveAttribute(
      'src',
      '/static/media/me-about-removebg-preview.cf8f84cb54c3b43c887f.png',
    );
  });
});
