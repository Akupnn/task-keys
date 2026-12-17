import { useState } from 'react';
import { IItem } from './index';

function ListItem({ item }: { item: IItem }) {
    const [name, setName] = useState(item.name);
    const [editing, setEditing] = useState(false);

    if (!editing) {
        return <div onClick={() => setEditing(true)}>{name}</div>;
    }

    return (
        <input
            autoFocus
            defaultValue={name}
            onKeyDown={(event) => {
                if (event.key === 'Enter') {
                    setName(event.currentTarget.value);
                    setEditing(false);
                } else if (event.key === 'Escape') {
                    setEditing(false);
                }
            }}
        />
    );
}

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const items = [...props.initialData];
    items.sort((a, b) => (props.sorting === 'ASC' ? a.id - b.id : b.id - a.id));

    return (
        <div>
            {items.map((item) => (
                <ListItem key={item.id} item={item} />
            ))}
        </div>
    );
}
