import "./App.css";
import { useState, type FormEvent } from "react";
import "./components/EnrolmentForm/EnrolmentForm.css";
import EnrolmentForm from "./components/EnrolmentForm/EnrolmentForm";
import EnrolList from "./components/EnrolList/EnrolList";
import type { Student } from "./entities/Student";

function App() {
  const [program, setProgram] = useState("UG");
  const [student, setStudent] = useState<Student>();
  const [ugEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);

  const handleChangeProgram = (event: FormEvent<HTMLLIElement>) => {
    const input = event.target as HTMLInputElement;
    setProgram(input.value);
  };

  const handleChangeEnrolments = (updateEnrolments: number) => {
    if (program === "UG") {
      setUGEnrolments(updateEnrolments);
    } else {
      setPGEnrolments(updateEnrolments);
    }
  };

  const selectedEnrolments = (): number => {
    return program === "UG" ? ugEnrolments : pgEnrolments;
  };
  return (
    <div className="App">
      <div className="programs">
        <ul className="ulEnrol">
          <li className="parentLabels" onChange={handleChangeProgram}>
            <input type="radio" value="UG" name="programGroup" defaultChecked />
            Grado
            <input
              type="radio"
              className="radioSel"
              value="PG"
              name="programGroup"
            />
            Postgrado
          </li>
          <li>
            Matriculaciones actuales ({program}): {selectedEnrolments()}
          </li>
        </ul>
      </div>
      <h1>Aplicación Matrícula</h1>
      <EnrolmentForm
        chosenProgram={program}
        onStudentChanged={setStudent}
        currentEnrolments={selectedEnrolments()}
        onChangeEnrolments={handleChangeEnrolments}
      />
      <EnrolList student={student} />
    </div>
  );
}

export default App;
