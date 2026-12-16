import { expect, test } from '@playwright/test';

async function scrollToChapterFraction(
  page: import('@playwright/test').Page,
  id: string,
  fraction: number,
) {
  await page.evaluate(
    ([chapter, f]) => {
      const el = document.getElementById(chapter as string)!;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      window.scrollTo(0, top + span * (f as number));
    },
    [id, fraction] as const,
  );
  await page.waitForTimeout(400);
}

for (const locale of ['en', 'fa'] as const) {
  test(`header navigation lands on readable text in chapters 04 and 05 (${locale})`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);

    const lawLink = locale === 'en' ? 'From Law to Code' : 'از حقوق تا کد';
    await page.getByRole('link', { name: lawLink, exact: true }).click();
    await expect(page.locator('#law-to-logic p').nth(1)).toHaveCSS('opacity', '1');

    const bootcampLink = locale === 'en' ? 'Bootcamp' : 'بوت‌کمپ';
    await page.getByRole('link', { name: bootcampLink, exact: true }).click();
    const bootcampStage = page.locator('#bootcamp > .sticky').first();
    await expect(bootcampStage).toHaveCSS('display', 'flex');
    await expect(bootcampStage.locator('.relative > div').first()).toHaveCSS('opacity', '1');
  });

  test(`04: "Frontend Developer" is DOM text at the end of the chapter (${locale})`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await scrollToChapterFraction(page, 'law-to-logic', 1);
    const label = page.getByTestId('law-to-label');
    await expect(label).toBeVisible();
    await expect(label).toContainText(locale === 'en' ? 'Frontend Developer' : 'فرانت‌اند');
  });

  test(`05: the badge is in the accessibility tree with its label (${locale})`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await scrollToChapterFraction(page, 'bootcamp', 1);
    const badge = page.getByRole('img', {
      name:
        locale === 'en'
          ? 'Top Student in Class — Bamdad Institute of Science and Technology'
          : /رتبه اول کلاس.*دانش و فناوری بامداد/,
    });
    await expect(badge).toBeVisible();
  });
}
