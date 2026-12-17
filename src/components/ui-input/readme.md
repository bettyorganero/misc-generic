# ui-input



<!-- Auto Generated Below -->


## Properties

| Property          | Attribute          | Description                                | Type                                                                                                                | Default  |
| ----------------- | ------------------ | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| `ariaDescription` | `aria-description` |                                            | `string`                                                                                                            | `''`     |
| `autocomplete`    | `autocomplete`     |                                            | `string`                                                                                                            | `'off'`  |
| `describedBy`     | `described-by`     |                                            | `string`                                                                                                            | `''`     |
| `disabled`        | `disabled`         |                                            | `boolean`                                                                                                           | `false`  |
| `inputId`         | `input-id`         |                                            | `string`                                                                                                            | `''`     |
| `invalid`         | `invalid`          |                                            | `boolean`                                                                                                           | `false`  |
| `max`             | `max`              | HTML `max` (e.g. date / time constraints). | `string`                                                                                                            | `''`     |
| `min`             | `min`              | HTML `min` (e.g. date / time constraints). | `string`                                                                                                            | `''`     |
| `name`            | `name`             |                                            | `string`                                                                                                            | `''`     |
| `placeholder`     | `placeholder`      |                                            | `string`                                                                                                            | `''`     |
| `readonly`        | `readonly`         |                                            | `boolean`                                                                                                           | `false`  |
| `required`        | `required`         |                                            | `boolean`                                                                                                           | `false`  |
| `step`            | `step`             | HTML `step` (e.g. time intervals).         | `string`                                                                                                            | `''`     |
| `type`            | `type`             |                                            | `"date" \| "datetime-local" \| "email" \| "number" \| "password" \| "search" \| "tel" \| "text" \| "time" \| "url"` | `'text'` |
| `valid`           | `valid`            |                                            | `boolean`                                                                                                           | `false`  |
| `value`           | `value`            |                                            | `string`                                                                                                            | `''`     |


## Events

| Event         | Description | Type                  |
| ------------- | ----------- | --------------------- |
| `fieldBlur`   |             | `CustomEvent<void>`   |
| `fieldFocus`  |             | `CustomEvent<void>`   |
| `valueChange` |             | `CustomEvent<string>` |


## Methods

### `openPicker() => Promise<void>`

Opens the native date/time picker when supported.

#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [datetime-field](../datetime-field)

### Graph
```mermaid
graph TD;
  datetime-field --> ui-input
  style ui-input fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
