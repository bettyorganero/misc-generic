import { newE2EPage } from '@stencil/core/testing';

describe('datetime-field', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<datetime-field></datetime-field>');

    const element = await page.find('datetime-field');
    expect(element).toHaveClass('hydrated');
  });
});
