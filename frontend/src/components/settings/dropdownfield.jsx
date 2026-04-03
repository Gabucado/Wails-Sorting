import { Children } from "react";

export default function Dropdown(props) {
    const { name, id, value, onChange, children } = props;

    return (
        <select name={name} id={id} value={value} onChange={onChange}>
            {Children.toArray(children)}
        </select>
    );
}