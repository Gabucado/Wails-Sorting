import { useState } from 'react';
import './App.css';

import {
    DebugState,
    CreateListOfElements,
    ShuffleValues,
    Sort
} from "../wailsjs/go/main/App";

import { SetupProvider } from "./states/SetupContext";
import Settings from "./components/settings/settings";

function App() {
    const [list, setList] = useState([]);
    const [state, setState] = useState();

    function handleSetupSubmit(data) {
        console.log('data del form:', data);
    }

    async function debugState() {
        const backendState = await DebugState()
        setState(backendState)
        console.log(backendState.List)
    }

    async function sort(algorithm) {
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

    async function createList(length) {
        await CreateListOfElements(length)
    }

    return (
        <div id="App">
            <SetupProvider onSubmit={handleSetupSubmit}>
                <Settings
                    onCreateList={createList}
                    onSort={sort}
                    onShuffle={shuffleValues}
                    onDebug={debugState}
                />
            </SetupProvider>
        </div>
    )
}

export default App
