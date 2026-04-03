export default function NumericField(props) {
    const { value, onChange, min, max, id, name } = props;

    return (
        <input
            type="number"
            id={id}
            name={name}
            value={value}
            min={min}
            max={max}
            onChange={onChange}
        />
    );
}