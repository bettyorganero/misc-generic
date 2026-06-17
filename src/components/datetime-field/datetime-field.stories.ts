import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components';
import type { DatetimeFieldInputType } from './datetime-field';

type DatetimeFieldArgs = {
  inputId: string;
  label: string;
  helpText: string;
  errorMessage: string;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
  valid: boolean;
  inputType: DatetimeFieldInputType;
  value: string;
  placeholder: string;
  min: string;
  max: string;
  step: string;
  hasPrefix: boolean;
  hasSuffix: boolean;
};

const meta: Meta<DatetimeFieldArgs> = {
  title: 'Misc Generic/Components/Form/Datetime Field',
  component: 'datetime-field',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Date, time, or datetime-local field using the shared field shell and `ui-input`. Value is the native string from the input (`valueChange`).',
      },
    },
  },
  argTypes: {
    inputId: { control: 'text' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    invalid: { control: 'boolean' },
    valid: { control: 'boolean' },
    inputType: {
      control: { type: 'select' },
      options: ['date', 'datetime-local', 'time'],
    },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    min: { control: 'text' },
    max: { control: 'text' },
    step: { control: 'text' },
    hasPrefix: { control: 'boolean' },
    hasSuffix: { control: 'boolean' },
    helpText: { control: 'text', if: { arg: 'hasSuffix', eq: true } },
    errorMessage: { control: 'text', if: { arg: 'hasSuffix', eq: true } },
  },
  args: {
    inputId: 'appointment-start',
    label: 'Appointment',
    disabled: false,
    required: false,
    invalid: false,
    valid: false,
    inputType: 'datetime-local',
    value: '',
    placeholder: '',
    min: '',
    max: '',
    step: '',
    hasPrefix: true,
    hasSuffix: true,
    helpText: 'Local timezone is used by the browser.',
    errorMessage: 'Please choose a valid date and time.',
  },
  render: (args) => html`
    <datetime-field
      .inputId=${args.inputId}
      .label=${args.label}
      .disabled=${args.disabled}
      .required=${args.required}
      .invalid=${args.invalid}
      .valid=${args.valid}
      .inputType=${args.inputType}
      .value=${args.value}
      .placeholder=${args.placeholder}
      .min=${args.min}
      .max=${args.max}
      .step=${args.step}
      .hasPrefix=${args.hasPrefix}
      .hasSuffix=${args.hasSuffix}
      .helpText=${args.hasSuffix ? args.helpText : ''}
      .errorMessage=${args.hasSuffix ? args.errorMessage : ''}
    >
      ${args.hasPrefix
        ? html`<i slot="prefix" class="fa-solid fa-calendar-days"></i>`
        : null}
      ${args.hasSuffix
        ? html`<i
            slot="suffix"
            class=${args.invalid
              ? 'fa-solid fa-circle-xmark'
              : args.valid
                ? 'fa-solid fa-circle-check'
                : 'fa-solid fa-circle-info'}
          ></i>`
        : null}
    </datetime-field>
  `,
};

export default meta;

export const Primary: StoryObj<DatetimeFieldArgs> = {};

export const DateOnly: StoryObj<DatetimeFieldArgs> = {
  args: {
    inputType: 'date',
    label: 'Birth date',
    value: '1990-05-15',
    min: '1900-01-01',
    max: '2099-12-31',
  },
};

export const TimeOnly: StoryObj<DatetimeFieldArgs> = {
  args: {
    inputType: 'time',
    label: 'Preferred time',
    value: '14:30',
    step: '900',
  },
};

export const Error: StoryObj<DatetimeFieldArgs> = {
  args: {
    invalid: true,
    hasSuffix: true,
    value: '',
  },
};

export const Success: StoryObj<DatetimeFieldArgs> = {
  args: {
    valid: true,
    value: '2026-04-10T15:30',
    hasSuffix: true,
    helpText: '',
  },
};

export const Disabled: StoryObj<DatetimeFieldArgs> = {
  args: {
    disabled: true,
    hasSuffix: true,
    value: '2026-04-10T12:00',
  },
};
