# @unsonet/simple-modal

A lightweight modal library with built-in responsive styles, automatic positioning, focus management, backdrop handling, and keyboard support.

`@unsonet/simple-modal` is designed to work with plain JavaScript or TypeScript and does not require a framework.

## Features

* Lightweight and dependency-free
* Built-in SCSS styles
* Responsive modal panel
* Automatic horizontal and vertical positioning
* Handles large modals and browser zoom
* Backdrop click to close
* `Escape` key support
* Focus management
* Light and dark theme support
* Prevents background scrolling while a modal is open
* Works with both modal IDs and `HTMLElement` instances

## Installation

```bash
npm install @unsonet/simple-modal
```

## Usage

Import the library:

```ts
import {
  openModal,
  closeModal
} from '@unsonet/simple-modal';
```

Import the default styles:

```scss
@use '@unsonet/simple-modal/src/styles.scss';
```

### HTML

A basic modal consists of three main parts:

```html
<div
  id="example-modal"
  class="simple-modal"
  aria-hidden="true"
>
  <div class="simple-modal__backdrop"></div>

  <div
    class="simple-modal__panel"
    role="dialog"
    aria-modal="true"
  >
    <div class="simple-modal__header">
      <h2>Example Modal</h2>

      <button
        class="close"
        type="button"
        aria-label="Close"
      >
        ×
      </button>
    </div>

    <div>
      Modal content
    </div>
  </div>
</div>
```

Open the modal:

```ts
openModal('example-modal');
```

Close it:

```ts
closeModal('example-modal');
```

You can also pass an `HTMLElement`:

```ts
const modal = document.getElementById('example-modal');

if (modal) {
  openModal(modal);
}
```

## Modal Structure

The library uses the following CSS classes:

| Class                     | Purpose                       |
| ------------------------- | ----------------------------- |
| `.simple-modal`           | Modal container               |
| `.simple-modal__backdrop` | Background overlay            |
| `.simple-modal__panel`    | Modal window                  |
| `.simple-modal__header`   | Optional modal header         |
| `.close`                  | Element that closes the modal |

The modal container occupies the viewport:

```css
.simple-modal {
  position: fixed;
  inset: 0;
}
```

The panel is positioned independently inside the modal container.

## Built-in Styles

The package provides the default styles for the complete modal component.

The panel includes:

* `720px` maximum width
* Responsive width on smaller screens
* Rounded corners
* Shadow
* Internal padding
* Flexbox layout
* Automatic vertical positioning
* Spacing for content extending below the panel

The default width is:

```css
width: min(720px, calc(100vw - 24px));
```

The backdrop uses a semi-transparent black overlay:

```css
background: rgba(0, 0, 0, 0.55);
```

You can override any of these styles in your application.

## Responsive Behavior

The modal is designed to work with panels of different sizes.

A panel that fits inside the viewport is centered vertically and horizontally.

When the panel becomes larger than the available viewport, the modal container becomes scrollable:

```css
.simple-modal.open {
  overflow: auto;
}
```

This allows large dialogs to remain accessible instead of being permanently clipped by the viewport.

The panel also includes additional spacing below its content to make the bottom edge accessible when scrolling.

## Browser Zoom

The modal position is recalculated when the viewport changes.

This is particularly important when the user increases browser zoom and the modal becomes larger than the available viewport.

The library uses the actual dimensions of `.simple-modal__panel` when calculating its position rather than relying exclusively on CSS viewport centering.

## Opening and Closing

### `openModal`

```ts
openModal(
  modal: HTMLElement | string,
  focusSelector?: string
): void;
```

Opens the specified modal.

`modal` can be either an element or the ID of an element:

```ts
openModal('example-modal');
```

or:

```ts
openModal(modalElement);
```

The modal receives the `open` class and its accessibility state is updated:

```html
aria-hidden="false"
```

### `closeModal`

```ts
closeModal(
  modal: HTMLElement | string,
  returnFocusSelector?: string
): void;
```

Closes the modal and restores its accessibility state:

```html
aria-hidden="true"
```

Example:

```ts
closeModal('example-modal');
```

## Focus Management

You can specify an element that should receive focus after opening:

```ts
openModal(
  'example-modal',
  'input[name="search"]'
);
```

The selector is resolved inside the modal.

You can also specify an element that should receive focus after closing:

```ts
closeModal(
  'example-modal',
  '#open-modal-button'
);
```

## Closing with Escape

Pressing `Escape` automatically closes the currently open modal.

No additional event handler is required.

## Closing with the Backdrop

Clicking the `.simple-modal__backdrop` automatically closes the modal.

For example:

```html
<div class="simple-modal__backdrop"></div>
```

## Close Button

Any element inside the modal with the `close` class will close its parent modal:

```html
<button class="close" type="button">
  Close
</button>
```

A custom button can therefore be used without additional JavaScript.

## Themes

The built-in styles support light and dark themes.

Light theme:

```html
<div data-theme="light">
  ...
</div>
```

Dark theme:

```html
<div data-theme="dark">
  ...
</div>
```

The panel automatically uses the corresponding colors.

### Light

```css
background: #fff;
color: #1e1e2f;
```

### Dark

```css
background: #1e1e2f;
color: #fff;
```

You can override these values with your own CSS.

## Preventing Background Scroll

While a modal is open, the library adds the `data-simple-modal-open` attribute.

The default styles use this attribute to prevent the document from scrolling:

```css
[data-simple-modal-open] {
  overflow: hidden;
}
```

This keeps the background page fixed while the modal is active.

## Accessibility

The library automatically manages the `aria-hidden` state of the modal.

When closed:

```html
aria-hidden="true"
```

When opened:

```html
aria-hidden="false"
```

For dialog semantics, use:

```html
<div
  class="simple-modal__panel"
  role="dialog"
  aria-modal="true"
>
```

It is also recommended to provide an accessible name using `aria-label` or `aria-labelledby`.

Example:

```html
<div
  class="simple-modal__panel"
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
>
  <h2 id="modal-title">
    Settings
  </h2>
</div>
```

## API

### `openModal()`

```ts
openModal(
  modal: HTMLElement | string,
  focusSelector?: string
): void;
```

| Parameter       | Type                    | Description                               |
| --------------- | ----------------------- | ----------------------------------------- |
| `modal`         | `HTMLElement \| string` | Modal element or its ID                   |
| `focusSelector` | `string`                | Optional selector of the element to focus |

### `closeModal()`

```ts
closeModal(
  modal: HTMLElement | string,
  returnFocusSelector?: string
): void;
```

| Parameter             | Type                    | Description                                             |
| --------------------- | ----------------------- | ------------------------------------------------------- |
| `modal`               | `HTMLElement \| string` | Modal element or its ID                                 |
| `returnFocusSelector` | `string`                | Optional selector of the element to focus after closing |

## Complete Example

```html
<div
  id="settings-modal"
  class="simple-modal"
  aria-hidden="true"
>
  <div class="simple-modal__backdrop"></div>

  <div
    class="simple-modal__panel"
    role="dialog"
    aria-modal="true"
    aria-labelledby="settings-title"
  >
    <div class="simple-modal__header">
      <h2 id="settings-title">
        Settings
      </h2>

      <button
        class="close"
        type="button"
        aria-label="Close"
      >
        ×
      </button>
    </div>

    <div>
      <label>
        Username
        <input name="username">
      </label>
    </div>
  </div>
</div>

<button id="open-settings">
  Open Settings
</button>
```

```ts
import {
  openModal
} from '@unsonet/simple-modal';

document
  .getElementById('open-settings')
  ?.addEventListener('click', () => {
    openModal(
      'settings-modal',
      'input[name="username"]'
    );
  });
```

## License

MIT

