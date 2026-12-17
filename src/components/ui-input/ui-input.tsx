import { Component, Element, Event, EventEmitter, Method, Prop, h } from '@stencil/core';

@Component({
  tag: 'ui-input',
  styleUrl: 'ui-input.css',
  shadow: true,
})
export class UiInput {
  @Element() el!: HTMLElement;

  @Prop() inputId: string = '';
  @Prop() name: string = '';
  @Prop() type:
    | 'text'
    | 'email'
    | 'password'
    | 'number'
    | 'tel'
    | 'url'
    | 'search'
    | 'date'
    | 'datetime-local'
    | 'time' = 'text';
  @Prop() placeholder: string = '';
  /** HTML `min` (e.g. date / time constraints). */
  @Prop() min: string = '';
  /** HTML `max` (e.g. date / time constraints). */
  @Prop() max: string = '';
  /** HTML `step` (e.g. time intervals). */
  @Prop() step: string = '';
  @Prop({ mutable: true }) value: string = '';
  @Prop() disabled: boolean = false;
  @Prop() required: boolean = false;
  @Prop() readonly: boolean = false;
  @Prop() autocomplete: string = 'off';
  @Prop() invalid: boolean = false;
  @Prop() valid: boolean = false;
  @Prop() describedBy: string = '';
  @Prop() ariaDescription: string = '';

  @Event() valueChange: EventEmitter<string>;
  @Event() fieldBlur: EventEmitter<void>;
  @Event() fieldFocus: EventEmitter<void>;

  private get nativeInput(): HTMLInputElement | null {
    return this.el.shadowRoot?.querySelector('input') ?? null;
  }

  /** Opens the native date/time picker when supported. */
  @Method()
  async openPicker(): Promise<void> {
    const input = this.nativeInput;
    if (!input || this.disabled || this.readonly) {
      return;
    }
    try {
      input.showPicker?.();
    } catch {
      // Some browsers throw without transient activation or without picker support.
      input.focus();
    }
  }

  private onInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.valueChange.emit(target.value);
  };

  private onBlur = () => {
    this.fieldBlur.emit();
  };

  private onFocus = () => {
    this.fieldFocus.emit();
  };

  render() {
    return (
      <input
        class={{
          'ui-input': true,
          'ui-input--valid': this.valid && !this.invalid,
          'ui-input--datetime':
            this.type === 'date' || this.type === 'datetime-local' || this.type === 'time',
        }}
        id={this.inputId || undefined}
        name={this.name || undefined}
        type={this.type}
        placeholder={this.placeholder || undefined}
        value={this.value}
        min={this.min || undefined}
        max={this.max || undefined}
        step={this.step || undefined}
        disabled={this.disabled}
        required={this.required}
        readOnly={this.readonly}
        autoComplete={this.autocomplete}
        aria-invalid={this.invalid ? 'true' : undefined}
        aria-describedby={this.describedBy || undefined}
        aria-description={this.ariaDescription || undefined}
        onInput={this.onInput}
        onBlur={this.onBlur}
        onFocus={this.onFocus}
      />
    );
  }
}
