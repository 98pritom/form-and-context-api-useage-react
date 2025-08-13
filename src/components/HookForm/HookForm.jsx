import React from 'react';
import useInputState from '../../hooks/useInputState';

const HookForm = () => {
    // const [name, handleName] = useInputState('rojoni hooked');
    const nameChange = useInputState('i am klanto');
    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(name);
        console.log(nameChange.value);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                {/* <input value={name} onChange={handleName} type="text" name='name' /> 
                <br /> */}
                <input {...nameChange} type="text" name='email' /> 
                <br />
                <input type="text" name='password' /> 
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookForm;