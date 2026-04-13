import React from 'react';

interface ButtonProps {
    label: string;
    variant: 'primary' | 'secondary' | 'danger';
    onClick?: () => void;
}

export const Button = ({ label, variant, onClick }: ButtonProps) => {
    const getStyle = () => {
        if (variant === 'primary') return { backgroundColor: '#007bff', color: 'white' };
        if (variant === 'danger') return { backgroundColor: '#dc3545', color: 'white' };
        return { backgroundColor: '#6c757d', color: 'white' };
    };

    return (
        <button
            onClick={onClick}
            style={{ ...getStyle(), padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
            {label}
        </button>
    );
};