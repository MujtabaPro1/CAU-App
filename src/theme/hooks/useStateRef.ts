import { useState, useRef, useCallback } from "react";

const useStateRef = (initialValue: any) => {
  const [state, setState] = useState(initialValue);
  const ref = useRef(state);

  // Custom setter that updates both state and ref
  const setRefState = useCallback((value: any) => {
    if (typeof value === "function") {
      setState((prevState: any) => {
        const newState = value(prevState);
        ref.current = newState;
        return newState;
      });
    } else {
      ref.current = value;
      setState(value);
    }
  }, []);

  return [state, setRefState, ref];
};

export default useStateRef;
