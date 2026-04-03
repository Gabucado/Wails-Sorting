import { createContext, useContext, useState } from "react";

const SetupContext = createContext(null);

export function SetupProvider({ children, onSubmit }) {
  const [fields, setFields] = useState({});

  function set(key, value) {
    setFields(prev => ({ ...prev, [key]: value }));
  }

  function get(key) {
    if (!(key in fields))
      throw new Exception(`[SetupContext] ${key} not in context`)
    return fields[key];
  }

  function submit() {
    onSubmit?.(fields);
  }

  return (
    <SetupContext.Provider value={{ get, set, submit, fields }}>
      {children}
    </SetupContext.Provider>
  );
}

export function useSetup() {
  return useContext(SetupContext);
}
