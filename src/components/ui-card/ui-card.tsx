import { Component, Element, Prop, State, h } from '@stencil/core';

@Component({
  tag: 'ui-card',
  styleUrl: 'ui-card.css',
  shadow: true,
})
export class UiCard {
  @Element() el!: HTMLElement;

  @State() private hasActionsSlot = false;

  /** Optional heading shown above the body. */
  @Prop() heading: string = '';

  /** Primary body text (used when no default slot content is provided). */
  @Prop() text: string = '';

  /** Optional image URL. When provided, the image is rendered on top. */
  @Prop() imageSrc: string = '';

  /** Accessible alt text for the image (required when `imageSrc` is set). */
  @Prop() imageAlt: string = '';

  componentDidLoad() {
    requestAnimationFrame(() => this.syncActionsSlot());
  }

  private hasSlot(name?: string): boolean {
    const selector = name ? `[slot="${name}"]` : ':not([slot])';
    return this.el.querySelector(selector) !== null;
  }

  private onActionsSlotChange = () => {
    this.syncActionsSlot();
  };

  private syncActionsSlot() {
    const slot = this.el.shadowRoot?.querySelector('slot[name="actions"]') as HTMLSlotElement | null;
    const hasContent = (slot?.assignedElements({ flatten: true }).length ?? 0) > 0;
    if (hasContent !== this.hasActionsSlot) {
      this.hasActionsSlot = hasContent;
    }
  }

  render() {
    const hasImage = !!this.imageSrc;
    const hasDefaultSlot = this.hasSlot();

    return (
      <article class="ui-card" part="card">
        <div class="ui-card__surface" part="surface">
          {hasImage ? (
            <img
              class="ui-card__image"
              part="image"
              src={this.imageSrc}
              alt={this.imageAlt || ''}
              loading="lazy"
            />
          ) : null}

          <div class="ui-card__content" part="content">
            {this.heading ? (
              <div class="ui-card__heading" part="heading">
                {this.heading}
              </div>
            ) : null}

            <div class="ui-card__body" part="body">
              {hasDefaultSlot ? <slot /> : this.text ? <p class="ui-card__text">{this.text}</p> : null}
            </div>

            <div
              class={{
                'ui-card__actions': true,
                'ui-card__actions--visible': this.hasActionsSlot,
              }}
              part="actions"
            >
              <slot name="actions" onSlotchange={this.onActionsSlotChange} />
            </div>
          </div>
        </div>
      </article>
    );
  }
}

