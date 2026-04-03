export default function Button(props) {
    const { name } = props;

    return <button className="button" {...props}>
        {name}
    </button>
}