# ui-card

Card container with optional heading, image, and actions slot.

## Slots

- Default slot: custom body content (optional).
- `actions`: right-aligned actions area (optional).

<!-- Auto Generated Below -->


## Properties

| Property   | Attribute   | Description                                                          | Type     | Default |
| ---------- | ----------- | -------------------------------------------------------------------- | -------- | ------- |
| `heading`  | `heading`   | Optional heading shown above the body.                               | `string` | `''`    |
| `imageAlt` | `image-alt` | Accessible alt text for the image (required when `imageSrc` is set). | `string` | `''`    |
| `imageSrc` | `image-src` | Optional image URL. When provided, the image is rendered on top.     | `string` | `''`    |
| `text`     | `text`      | Primary body text (used when no default slot content is provided).   | `string` | `''`    |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"actions"` |             |
| `"body"`    |             |
| `"card"`    |             |
| `"content"` |             |
| `"heading"` |             |
| `"image"`   |             |
| `"surface"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
