import React, { useState } from 'react';

const StatefulForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, email, password);
        if(password.length < 6) {
            setError('password must be 6 char.');
        }else {
            setError('');
        }
    }

    const handleNamechange = (e) => {
        console.log(e.target.value);
        setName(e.target.value);
    }
    const handleEmailChange = (e) => {
        console.log(e.target.value);
        setEmail(e.target.value);
    }
    const handlePasswordChage = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input onChange={handleNamechange} type="text" name='name' /> 
                <br />
                <input onChange={handleEmailChange} type="text" name='email' /> 
                <br />
                <input onChange={handlePasswordChage} type="password" name='password' /> 
                <br />
                <input type="submit" value="Submit" />
            </form>
            {error && <p>{error}</p>}
        </div>
    );
};

export default StatefulForm;