import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Table from './components/Table/Table';
import AccountForm from './components/Form/AccountForm';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app">
          <nav className="navbar">
            <div className="nav-container">
              <h1 className="nav-logo">Actify</h1>
              <div className="nav-links">
                <NavLink to="/" className="nav-link" end>
                  Account
                </NavLink>
                <NavLink to="/create" className="nav-link">
                  Create
                </NavLink>
              </div>
            </div>
          </nav>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Table />} />
              <Route path="/create" element={<AccountForm />} />
            </Routes>
          </main>
        </div>
      </Router>
    </Provider>
  );
}

export default App;

