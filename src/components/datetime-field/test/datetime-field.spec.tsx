import { newSpecPage } from '@stencil/core/testing';
import { DatetimeField } from '../datetime-field';
import { UiInput } from '../../ui-input/ui-input';

describe('datetime-field', () => {
  it('renders label linked to control and ui-input', async () => {
    const page = await newSpecPage({
      components: [DatetimeField, UiInput],
      html: `<datetime-field label="Start" input-id="dt-1" input-type="date"></datetime-field>`,
    });

    const label = page.root?.shadowRoot?.querySelector('.field__label');
    const input = page.root?.shadowRoot?.querySelector('ui-input');

    expect(label?.textContent?.trim()).toBe('Start');
    expect(label?.getAttribute('for')).toBe('dt-1');
    expect(input).not.toBeNull();
    expect(input?.getAttribute('type')).toBe('date');
  });

  it('forwards valueChange from the inner input', async () => {
    const page = await newSpecPage({
      components: [DatetimeField, UiInput],
      html: `<datetime-field input-id="dt-2" input-type="date"></datetime-field>`,
    });

    let received: string | undefined;
    page.root?.addEventListener('valueChange', ((e: CustomEvent<string>) => {
      received = e.detail;
    }) as EventListener);

    const nativeInput = page.root?.shadowRoot
      ?.querySelector('ui-input')
      ?.shadowRoot?.querySelector('input') as HTMLInputElement | null;
    expect(nativeInput).not.toBeNull();
    nativeInput!.value = '2026-01-01';
    nativeInput!.dispatchEvent(new Event('input', { bubbles: true }));

    await page.waitForChanges();
    expect(received).toBe('2026-01-01');
  });

  it('shows error in live region when invalid', async () => {
    const page = await newSpecPage({
      components: [DatetimeField, UiInput],
      html: `<datetime-field invalid error-message="Required"></datetime-field>`,
    });

    const error = page.root?.shadowRoot?.querySelector('.field__error');
    expect(error?.getAttribute('aria-live')).toBe('polite');
    expect(error?.textContent?.trim()).toBe('Required');
  });
});
