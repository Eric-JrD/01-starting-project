import React from 'react';

export function Todo(props){
    return <li>{props.text}</li>;
}

export const DUMMY_TODOS = [
    'Learn React',
    'Practice React',
    'Profit!'
];

export default function App(){
    return(
        <ul>
            {DUMMY_TODOS.map((todo) => (
                <Todo key={todo} text={todo} />
            ))}
        </ul>
    );
}