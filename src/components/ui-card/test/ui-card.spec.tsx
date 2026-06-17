import { newSpecPage } from '@stencil/core/testing';
import { UiCard } from '../ui-card';

describe('ui-card', () => {
  it('renders with text prop', async () => {
    const page = await newSpecPage({
      components: [UiCard],
      html: `<ui-card text="Hello"></ui-card>`,
    });

    expect(page.root).toEqualHtml(`
      <ui-card text="Hello">
        <mock:shadow-root>
          <article class="ui-card" part="card">
            <div class="ui-card__surface" part="surface">
              <div class="ui-card__content" part="content">
                <div class="ui-card__body" part="body">
                  <p class="ui-card__text">
                    Hello
                  </p>
                </div>
                <div class="ui-card__actions" part="actions">
                  <slot name="actions"></slot>
                </div>
              </div>
            </div>
          </article>
        </mock:shadow-root>
      </ui-card>
    `);
  });

  it('renders actions slot when provided', async () => {
    const page = await newSpecPage({
      components: [UiCard],
      html: `<ui-card text="Hello"><button slot="actions">Ok</button></ui-card>`,
    });

    expect(page.root?.shadowRoot?.querySelector('.ui-card__actions')).not.toBeNull();
  });
});

