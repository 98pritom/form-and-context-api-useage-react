import { useState } from "react"

const useInputState = (defaultValue = null) => {
    const [value, setValue] = useState(defaultValue);

    // returning as array
    // const handleChange = e => {
    //     setValue(e.target.value);
    // }
    // return [value, handleChange];

    

    // returning as object
    const onChange = (e) => {
        setValue(e.target.value);
    }

    return {
        value,
        onChange,
    }
}

export default useInputState;