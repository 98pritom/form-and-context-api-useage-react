import React from 'react';

const ResuabelForm = ({handleSubmit, btnTitle='Submit', children}) => {
    const handleLocalSubmit = e => {
        e.preventDefault();
        const data = {
            name: e.target.name.value,
            email: e.target.email.value,
            password: e.target.password.value,
        }
        handleSubmit(data);
    }
    return (
        <div>
            {children}
            <form onSubmit={handleLocalSubmit}>
                <input type="text" name='name' /> 
                <br />
                <input type="text" name='email' /> 
                <br />
                <input type="text" name='password' /> 
                <br />
                <input type="submit" value={btnTitle} />
            </form>
        </div>
    );
};

export default ResuabelForm;