import { Component, Event, EventEmitter, Prop, State, Watch, h } from '@stencil/core';

export type DatetimeFieldInputType = 'date' | 'datetime-local' | 'time';

let fieldCounter = 0;

@Component({
  tag: 'datetime-field',
  styleUrl: 'datetime-field.css',
  shadow: true,
})
export class DatetimeField {
  @Prop() inputId: string = '';
  @Prop() label: string = '';
  @Prop() helpText: string = '';
  @Prop() errorMessage: string = '';
  @Prop() disabled: boolean = false;
  @Prop() required: boolean = false;
  @Prop() invalid: boolean = false;
  @Prop() valid: boolean = false;
  @Prop() hasPrefix: boolean = false;
  @Prop() hasSuffix: boolean = true;
  /** Maps to native `<input type="…">` for date/time picking. */
  @Prop() inputType: DatetimeFieldInputType = 'datetime-local';
  @Prop() value: string = '';
  @Prop() placeholder: string = '';
  @Prop() min: string = '';
  @Prop() max: string = '';
  @Prop() step: string = '';

  @State() internalValue: string = '';

  @Event() valueChange: EventEmitter<string>;

  private generatedId = `datetime-field-${++fieldCounter}`;

  private get resolvedId(): string {
    return this.inputId || this.generatedId;
  }

  componentWillLoad() {
    this.internalValue = this.value;
  }

  @Watch('value')
  onValuePropChange(nextValue: string) {
    this.internalValue = nextValue;
  }

  private onInputValueChange = (event: CustomEvent<string>) => {
    const next = event.detail;
    this.internalValue = next;
    this.valueChange.emit(next);
  };

  private get ariaDescription(): string {
    if (!this.hasSuffix) {
      return '';
    }
    return this.invalid ? this.errorMessage : this.helpText;
  }

  render() {
    const isValid = this.valid && !this.invalid;
    const helpId = this.helpText ? `${this.resolvedId}-help` : '';
    const errorId = this.invalid && this.errorMessage ? `${this.resolvedId}-error` : '';

    return (
      <div
        class={`field ${this.invalid ? 'field--invalid' : ''} ${isValid ? 'field--valid' : ''} ${this.disabled ? 'field--disabled' : ''}`}
      >
        {this.label ? (
          <label class="field__label" htmlFor={this.resolvedId}>
            {this.label}
            {this.required ? <span class="field__required">*</span> : null}
          </label>
        ) : null}

        <div class="field__content">
          <div class="field__control">
            {this.hasPrefix ? (
              <span class="field__prefix">
                <slot name="prefix"></slot>
              </span>
            ) : null}

            <div class="field__input">
              <ui-input
                inputId={this.resolvedId}
                name={this.inputId || this.generatedId}
                type={this.inputType}
                placeholder={this.placeholder}
                value={this.internalValue}
                min={this.min}
                max={this.max}
                step={this.step}
                disabled={this.disabled}
                required={this.required}
                invalid={this.invalid}
                valid={this.valid}
                ariaDescription={this.ariaDescription}
                autocomplete="off"
                onValueChange={this.onInputValueChange}
              ></ui-input>
            </div>

            {this.hasSuffix ? (
              <span class="field__suffix">
                <slot name="suffix"></slot>
              </span>
            ) : null}
          </div>
        </div>

        {this.invalid && this.errorMessage ? (
          <p class="field__error" id={errorId} aria-live="polite">
            {this.errorMessage}
          </p>
        ) : this.helpText ? (
          <p class="field__help" id={helpId} aria-live="polite">
            {this.helpText}
          </p>
        ) : null}
      </div>
    );
  }
}
