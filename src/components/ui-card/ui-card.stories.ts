import type { Meta, StoryObj } from '@storybook/web-components';

type UiCardArgs = {
  heading: string;
  text: string;
  hasImage: boolean;
  imageSrc: string;
  imageAlt: string;
  hasActions: boolean;
};

const buildUiCardSource = (args: UiCardArgs): string => {
  const attrs: string[] = [];
  if (args.heading) attrs.push(`heading="${args.heading}"`);
  if (args.text) attrs.push(`text="${args.text}"`);
  if (args.hasImage && args.imageSrc) {
    attrs.push(`image-src="${args.imageSrc}"`, `image-alt="${args.imageAlt || ''}"`);
  }

  const actions = args.hasActions
    ? `\n  <ui-button slot="actions" variant="secondary" size="small" label="Cancel"></ui-button>\n  <ui-button slot="actions" variant="primary" size="small" label="Save"></ui-button>\n`
    : '';

  return `<ui-card ${attrs.join(' ')}>${actions}</ui-card>`;
};

const renderUiCard = (args: UiCardArgs): HTMLElement => {
  const mount = document.createElement('div');
  mount.innerHTML = buildUiCardSource(args);
  return mount.querySelector('ui-card') as HTMLElement;
};

const meta: Meta<UiCardArgs> = {
  title: 'Misc Generic/Components/UI Card',
  component: 'ui-card',
  tags: ['autodocs'],
  parameters: {
    docs: {
      story: {
        render: (args) => renderUiCard(args as UiCardArgs),
      },
      source: {
        transform: (_src, context) => buildUiCardSource(context.args as UiCardArgs),
      },
    },
  },
  argTypes: {
    heading: { control: 'text' },
    text: { control: 'text' },
    hasImage: { control: 'boolean' },
    imageSrc: { control: 'text', if: { arg: 'hasImage', eq: true } },
    imageAlt: { control: 'text', if: { arg: 'hasImage', eq: true } },
    hasActions: { control: 'boolean' },
  },
  args: {
    heading: 'Card title',
    text: 'Contenido de ejemplo: texto simple para el cuerpo del card.',
    hasImage: false,
    imageSrc: 'https://picsum.photos/800/300',
    imageAlt: 'Decorative preview',
    hasActions: false,
  },
  render: (args) => renderUiCard(args),
};

export default meta;

export const SoloTexto: StoryObj<UiCardArgs> = {
  args: {
    hasImage: false,
    hasActions: false,
  },
};

export const TextoConActions: StoryObj<UiCardArgs> = {
  args: {
    hasImage: false,
    hasActions: true,
  },
};

export const ImagenTextoActions: StoryObj<UiCardArgs> = {
  args: {
    hasImage: true,
    hasActions: true,
    imageAlt: 'Landscape',
  },
};

