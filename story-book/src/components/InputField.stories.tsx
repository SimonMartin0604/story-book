import type { Meta, StoryObj } from '@storybook/react';
import { InputField } from './InputField';

const meta: Meta<typeof InputField> = {
    title: 'Komponensek/BeviteliMezo',
    component: InputField,
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Ures: Story = {
    args: { szoveg: 'Felhasználónév', ertek: '', hiba: '' },
};

export const Kitoltott: Story = {
    args: { szoveg: 'Felhasználónév', ertek: 'kovacs_bela', hiba: '' },
};

export const Hibas: Story = {
    args: {
        szoveg: 'Email cím',
        ertek: 'rossz-email',
        hiba: 'Érvénytelen formátum!'
    },
};