import React from 'react';
import LoginForm from './components/LoginForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Goals App</h1>
      </header>
      <main>
        <LoginForm />
      </main>
    </div>
  );
}

export default App;
