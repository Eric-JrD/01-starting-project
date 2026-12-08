
import React, { useState } from 'react';

export default function App() {
    const [warning, setWarning] = useState(false);

    return (
        <div>
            {warning && (
                <div data-testid="alert" id="alert">
                    <h2>Are you sure?</h2>
                    <p>These changes can't be reverted!</p>
                    <button onClick={() => setWarning(false)}>
                        Proceed
                    </button>
                </div>
            )}

            <button onClick={() => setWarning(true)}>
                Delete
            </button>
        </div>
    );
}
