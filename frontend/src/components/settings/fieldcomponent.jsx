import Label from "./label";

export default function Field(props) {
    const { name, children } = props;
    return <div className="field">
        <Label value={name} />
        {children}
    </div>
}