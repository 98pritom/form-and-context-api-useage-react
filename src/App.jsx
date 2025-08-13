
import './App.css'
import Grandpa from './components/Grandpa/Grandpa'
import HookForm from './components/HookForm/HookForm'
import RefForm from './components/RefForm/RefForm'
import ResuabelForm from './components/ReusableForm/ResuabelForm'
import SimpleForm from './components/Simpleform/SimpleForm'
import StatefulForm from './components/StatefulForm/StatefulForm'

function App() {

  // const handleSignUpSubmit = (data) => {
  //   console.log('Sign Up Data:', data);
  // }

  // const handleSignInSubmit = (data) => {
  //   console.log('Sign In Data:', data);
  // }

  return (
    <>
      <h1>Vite + React</h1>

      <Grandpa></Grandpa>

      {/* <SimpleForm></SimpleForm> */}
      {/* <StatefulForm></StatefulForm> */}
      {/* <RefForm></RefForm> */}
      {/* <HookForm></HookForm> */}
      {/* <ResuabelForm 
      formTitle={'Sign Up'} 
      handleSubmit={handleSignUpSubmit} 
      btnTitle={'Register'}>
        <div>
          <h2>Sign Up</h2>
          <p>Sign Up to create new account.</p>
        </div>
      </ResuabelForm>
      <ResuabelForm 
      formTitle={'Sign In'} 
      handleSubmit={handleSignInSubmit} 
      btnTitle={'Log In'}>
        <div>
          <h2>Sign In</h2>
          <p>Sign In to your account.</p>
        </div>
      </ResuabelForm> */}
    </>
  )
}

export default App
