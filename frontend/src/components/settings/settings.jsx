import { useSetup } from "../../states/SetupContext";
import Field from "./fieldcomponent";
import NumericField from "./numberfield";
import Dropdown from "./dropdownfield";
import DropdownItem from "./dropdownitemfield";
import Button from "./button";

export default function Settings(props) {
    const { onCreateList, onSort, onShuffle, onDebug } = props;
    const { get, set } = useSetup();

    function handleAlgorithmChange(e) {
        set("algorithm", e.target.value);
    }

    function handleCreateList() {
        const length = Number(get("length")) || 10;
        onCreateList(length);
    }

    function handleSort() {
        const algorithm = get("algorithm") || "radixSort";
        onSort(algorithm);
    }

    return (
        <div className="settings">
            <Field name="Quantity">
                <NumericField
                    id="length"
                    name="length"
                    value={get("length") || 10}
                    min={1}
                    max={250}
                    onChange={e => set("length", e.target.value)}
                />
            </Field>

            <Field name="Algorithm">
                <Dropdown
                    name="algorithm"
                    id="algorithm"
                    value={get("algorithm") || "radixSort"}
                    onChange={handleAlgorithmChange}
                >
                    <DropdownItem value="radixSort" name="Radix Sort" />
                    <DropdownItem value="bubbleSort" name="Bubble Sort" />
                </Dropdown>
            </Field>

            <Field name="Actions">
                <Button name="Create List" func={handleCreateList} />
                <Button name="Sort" func={handleSort} />
                <Button name="Shuffle" func={onShuffle} />
                <Button name="Debug" func={onDebug} />
            </Field>
        </div>
    );
}