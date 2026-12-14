import "./App.css";
import { useState } from "react";
import EnrolmentForm from "./components/EnrolmentForm/EnrolmentForm";
import EnrolList from "./components/EnrolList/EnrolList";
import { EnrolmentViewModel } from "./viewmodels/EnrolmentViewModel";
import { useEnrolmentViewModel } from "./viewmodels/useEnrolmentViewModel";

function App() {
  const [viewModel] = useState(() => new EnrolmentViewModel());

  const {
    state,
    currentEnrolments,
    btnTitle,
    estado,
    accion,
    pendiente,
    reiniciarError,
  } = useEnrolmentViewModel(viewModel);

  return (
    <div className="App">
      <div className="programs">
        <ul className="ulEnrol">
          <li className="parentLabels">
            <input
              type="radio"
              value="UG"
              name="programGroup"
              checked={state.program === "UG"}
              disabled={pendiente}
              onChange={() => viewModel.setProgram("UG")}
            />
            Grado
            <input
              type="radio"
              className="radioSel"
              value="PG"
              name="programGroup"
              checked={state.program === "PG"}
              disabled={pendiente}
              onChange={() => viewModel.setProgram("PG")}
            />
            Postgrado
          </li>

          <li>
            Matriculaciones actuales ({state.program}): {currentEnrolments}
          </li>
        </ul>
      </div>

      <h1>Aplicación Matrícula</h1>

      <EnrolmentForm
        chosenProgram={state.program}
        editingStudentID={state.editingStudentID}
        firstName={state.firstName}
        lastName={state.lastName}
        welcomeMessage={state.welcomeMessage}
        btnTitle={btnTitle}
        action={accion}
        pendiente={pendiente}
        error={estado.error}
        guardados={estado.guardados}
        onFirstNameChanged={(value) => viewModel.setFirstName(value)}
        onLastNameChanged={(value) => viewModel.setLastName(value)}
        onCancel={() => {
          viewModel.cancelEditing();
          reiniciarError();
        }}
      />

      <div inert={pendiente} aria-busy={pendiente}>
        <EnrolList
          students={state.students}
          onStudentRemoved={(student) => {
            viewModel.removeStudent(student);
            reiniciarError();
          }}
          onStudentEditing={(student) => {
            viewModel.editStudent(student);
            reiniciarError();
          }}
        />
      </div>
    </div>
  );
}

export default App;
