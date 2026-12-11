import './App.css';
import { useState, type ChangeEvent } from 'react';
import './components/EnrolmentForm/EnrolmentForm.css';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';

function App() {
  const [program, setProgram] = useState('UG');
  const [enrolments, setEnrolments] = useState(0);

  const handleChangeProgram = (event: ChangeEvent<HTMLSelectElement>) => {
    setProgram(event.target.value);
  };

  const handleChangeEnrolments = (updatedEnrolments: number) => {
    setEnrolments(updatedEnrolments);
  }
  return (
    <div className="App">
      <div className="programs">
        <label> Selecciona el tipo de estudio: </label>
        <select className="appDropDowns" onChange={handleChangeProgram} value={program}>
          <option value="UG">Grado</option>
          <option value="PG">Posgrado</option>
        </select>
        <div> Número de matriculaciones: {enrolments}</div>
      </div>
      <h1>Aplicación Matrícula</h1>
      <EnrolmentForm chosenProgram={program} currentEnrolments={enrolments} onChangeEnrolments={handleChangeEnrolments} />
    </div>
  );
}

export default App;