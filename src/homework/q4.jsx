
import React, { useState } from 'react';
import './q4.css';

export default function App() {
    const [active, setActive] = useState(false);

    return (
        <div>
            <p className={active ? 'active' : ''}>Style me!</p>

            <button onClick={() => setActive(!active)}>
                Toggle style
            </button>
        </div>
    );
}
