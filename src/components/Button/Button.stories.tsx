import preview from '../../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: 'Button' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
})

export const Primary = meta.story({
  args: { variant: 'primary', children: 'Primary' },
})

export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'Secondary' },
})

export const Ghost = meta.story({
  args: { variant: 'ghost', children: 'Ghost' },
})

export const Sizes = meta.story({
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
})

export const Disabled = meta.story({
  args: { disabled: true, children: 'Disabled' },
})

export const Loading = meta.story({
  args: { loading: true, children: 'Saving' },
})