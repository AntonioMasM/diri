import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import "./EnrolmentForm.css";
import type { Student } from "../../entities/Student";

interface EnrolmentFormProps {
  chosenProgram: string;
  currentEnrolments: number;
  onChangeEnrolments: (updateEnrolments: number) => void;
  onStudentChanged: (student: Student) => void;
  editingStudent?: Student;
}

function EnrolmentForm(props: EnrolmentFormProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [btnTitle, setBtnTitle] = useState("Registrar");
  const [editingStudentID, setEditingStudentID] = useState<string>();

  /* eslint-disable react-hooks/set-state-in-effect -- Patrón docente de la diapositiva 245. */
  useEffect(() => {
    if (props.editingStudent) {
      setEditingStudentID(props.editingStudent.id);
      setFirstName(props.editingStudent.firstName);
      setLastName(props.editingStudent.lastName);
      setBtnTitle("Actualizar");
    }
  }, [props.editingStudent]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const limpiar = () => {
    setEditingStudentID(undefined);
    setFirstName("");
    setLastName("");
    setBtnTitle("Registrar");
    nameInputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);

    // Solo cuentan las altas.
    if (editingStudentID === undefined) {
      props.onChangeEnrolments(props.currentEnrolments + 1);
    }

    props.onStudentChanged({
      id: editingStudentID,
      firstName,
      lastName,
      program: props.chosenProgram,
    });

    limpiar();
  };

  return (
    <div>
      <form className="enrolForm" onSubmit={handleSubmit}>
        <h2>Datos del Estudiante - {props.chosenProgram}</h2>
        <label>Nombre:</label>
        <input
          type="text"
          name="fname"
          onChange={(event) => setFirstName(event.target.value)}
          ref={nameInputRef}
          value={firstName}
        />

        <br />
        <label>Apellido:</label>
        <input
          type="text"
          name="lname"
          onChange={(event) => setLastName(event.target.value)}
          value={lastName}
        />

        <br />
        <br />

        <input type="submit" value={btnTitle} />
        <button type="button" onClick={limpiar}>
          Cancelar
        </button>
        <label id="welcomeMessage" className="message">
          {welcomeMessage}
        </label>
      </form>
    </div>
  );
}

export default EnrolmentForm;
