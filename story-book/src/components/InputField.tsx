import React from 'react';

interface InputProps {
    ertek: string;
    szoveg: string;
    hiba?: string;
    onChange: (val: string) => void;
}

export const InputField = ({ ertek, szoveg, hiba, onChange }: InputProps) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '250px' }}>
            <label>{szoveg}</label>
            <input
                type="text"
                value={ertek}
                onChange={(e) => onChange(e.target.value)}
                style={{ border: hiba ? '2px solid red' : '1px solid #ccc', padding: '8px' }}
            />
            {hiba && <span style={{ color: 'red', fontSize: '12px' }}>{hiba}</span>}
        </div>
    );
};