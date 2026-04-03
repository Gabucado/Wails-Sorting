export default function Label(props) {
    const { value } = props;
    return <div className="label">
        <p> {value} </p>
    </div>
}