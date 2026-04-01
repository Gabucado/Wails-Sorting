import {useState} from 'react';
import './App.css';

import {
    DebugState,
    CreateListOfElements,
    ShuffleValues,
    Sort
} from "../wailsjs/go/main/App"


function App() {
    const [algorithm, setAlgorithm] = useState('');
    const [length, setLength] = useState(10);
    const [list, setList] = useState([]);
    const [state, setState] = useState();

    function updateAlgorithm(e) {
        let {value} = e.target
        setAlgorithm(value)
    }

    async function debugState() {
        const backendState = await DebugState()
        setState(backendState)
        console.log(backendState.List)
    }

    function updateLength(e) {
        let {value} = e.target
        setLength(parseInt(value, 10))
    }

    async function sort() {
        if (!algorithm) {
            console.warn('No algorithm selected')
            return
        }

        await Sort(algorithm)

        const backendState = await DebugState()
        setState(backendState)

        if (backendState?.List) {
            setList(backendState.List)
        }
    }

    async function shuffleValues() {
        await ShuffleValues()
    }

    async function createList () {
        await CreateListOfElements(length)
    }

    return (
        <div id="App">
            <div className="settings">
                <div className="field">
                    <label htmlFor="">Quantity</label>
                    <input type="number" name="" id="" about='Quantity of elements to visualize' onChange={updateLength} min={1} max={250} value={length}/>
                </div>
                <div className="field">
                    <label htmlFor="">Algorithm</label>
                    <select name="Algorithm Selector" id="algorithm" onChange={updateAlgorithm} value={algorithm}>
                        <option value="radixSort">Radix Sort</option>
                        <option value="bubbleSort">Bubble Sort</option>
                    </select>
                </div>
                <div className="field">
                    <button type="button" onClick={createList}>Create List</button>
                </div>
                <div className="field">
                    <input type="button" value="Sort" onClick={sort} />
                </div>
                <div className="field">
                    <input type="button" value="Shuffle" onClick={shuffleValues} />
                </div>
                <div className="field">
                    <button type="button" onClick={debugState}>Debug</button>
                </div>
            </div>
        </div>
    )
}

export default App
