import { useState } from 'react';

import JSXExercise from './exercises/JSXExercise';
import StudentProfile from './exercises/StudentProfile';
import DeveloperProps from './exercises/DeveloperProps';
import ProductProps from './exercises/ProductProps';
import Counter from './exercises/Counter';
import StudentResult from './exercises/StudentResult';

import './App.css';

function App() {

  const [selectedExercise, setSelectedExercise] = useState('jsx');

  // Functions for selecting exercises

  function showJSX() {
    setSelectedExercise('jsx');
  }

  function showStudentProfile() {
    setSelectedExercise('student');
  }

  function showDeveloperProps() {
    setSelectedExercise('developer');
  }

  function showProductProps() {
    setSelectedExercise('product');
  }

  function showCounter() {
    setSelectedExercise('counter');
  }

  function showStudentResult() {
    setSelectedExercise('result')
  }


  // Deciding which exercise to display

  let Display;

  if (selectedExercise === 'jsx') {
    Display = <JSXExercise />
  }
  else if (selectedExercise === 'student') {
    Display = <StudentProfile />;
  }
  else if (selectedExercise === 'developer') {
    Display = <DeveloperProps />;
  }
  else if (selectedExercise === 'product') {
    Display = <ProductProps />;
  }
  else if (selectedExercise === 'counter') {
    Display = <Counter />;
  } else if (selectedExercise === 'result') {
    Display = <StudentResult />
  }

  return (
    <div className="dashboard">

      <header>
        <h1>My React Learning Dashboard</h1>
        <p>Welcome to my collection of React practical exercises.</p>
      </header>

      <nav className="exercise-buttons">

        <button onClick={showJSX}>JSX</button>

        <button onClick={showStudentProfile}>
          Student Profile
        </button>

        <button onClick={showDeveloperProps}>
          Developer Props
        </button>

        <button onClick={showProductProps}>
          Product Props
        </button>

        <button onClick={showCounter}>
          Counter
        </button>
        <button onClick={showStudentResult}>
          Student Result
        </button>
      </nav>

      <main className="exercise-container">

        {Display}

      </main>

    </div>
  );
}

export default App;

