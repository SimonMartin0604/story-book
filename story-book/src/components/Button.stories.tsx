import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
    title: 'Komponensek/Gomb',
    component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Alapertelmezett: Story = {
    args: { label: 'Mentés', variant: 'primary' },
};

export const Masodlagos: Story = {
    args: { label: 'Mégse', variant: 'secondary' },
};

export const Torles: Story = {
    args: { label: 'Törlés', variant: 'danger' },
};