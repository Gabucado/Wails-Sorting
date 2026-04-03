export default function DropdownItem(props) {
    const { value, name } = props;
    return <option {...props} value={value}>{name}</option>
}