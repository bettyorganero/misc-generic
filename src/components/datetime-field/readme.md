# datetime-field



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description                                              | Type                                   | Default            |
| -------------- | --------------- | -------------------------------------------------------- | -------------------------------------- | ------------------ |
| `disabled`     | `disabled`      |                                                          | `boolean`                              | `false`            |
| `errorMessage` | `error-message` |                                                          | `string`                               | `''`               |
| `hasPrefix`    | `has-prefix`    |                                                          | `boolean`                              | `false`            |
| `hasSuffix`    | `has-suffix`    |                                                          | `boolean`                              | `true`             |
| `helpText`     | `help-text`     |                                                          | `string`                               | `''`               |
| `inputId`      | `input-id`      |                                                          | `string`                               | `''`               |
| `inputType`    | `input-type`    | Maps to native `<input type="…">` for date/time picking. | `"date" \| "datetime-local" \| "time"` | `'datetime-local'` |
| `invalid`      | `invalid`       |                                                          | `boolean`                              | `false`            |
| `label`        | `label`         |                                                          | `string`                               | `''`               |
| `max`          | `max`           |                                                          | `string`                               | `''`               |
| `min`          | `min`           |                                                          | `string`                               | `''`               |
| `placeholder`  | `placeholder`   |                                                          | `string`                               | `''`               |
| `required`     | `required`      |                                                          | `boolean`                              | `false`            |
| `step`         | `step`          |                                                          | `string`                               | `''`               |
| `valid`        | `valid`         |                                                          | `boolean`                              | `false`            |
| `value`        | `value`         |                                                          | `string`                               | `''`               |


## Events

| Event         | Description | Type                  |
| ------------- | ----------- | --------------------- |
| `valueChange` |             | `CustomEvent<string>` |


## Dependencies

### Depends on

- [ui-input](../ui-input)

### Graph
```mermaid
graph TD;
  datetime-field --> ui-input
  style datetime-field fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
