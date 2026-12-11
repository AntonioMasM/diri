import { useRef, useState } from "react";
import type { FormEvent } from "react";
import "./EnrolmentForm.css";
import type { Student } from "../../entities/Student";

interface EnrolmentFormProps {
  chosenProgram: string;
  currentEnrolments: number;
  onChangeEnrolments: (updateEnrolments: number) => void;
  onStudentChanged: (student: Student) => void;
}

function EnrolmentForm(props: EnrolmentFormProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);
    props.onChangeEnrolments(props.currentEnrolments + 1);

    const student: Student = {
      firstName: firstName,
      lastName: lastName,
      program: props.chosenProgram,
    };

    props.onStudentChanged(student);

    event.currentTarget.reset();
    nameInputRef.current?.focus();
    event.preventDefault();
  };

  return (
    <div>
      <form className="enrolForm" onSubmit={handleSubmit}>
        <h2>Datos del Estudiante - {props.chosenProgram}</h2>
        <label>Nombre:</label>
        <input
          type="text"
          ref={nameInputRef}
          name="fname"
          onBlur={(e) => setFirstName(e.target.value)}
        />

        <br />
        <label>Apellido:</label>
        <input
          type="text"
          name="lname"
          onBlur={(e) => setLastName(e.target.value)}
        />

        <br />
        <br />

        <input type="submit" value="Registrar" />

        <label id="welcomeMessage" className="message">
          {welcomeMessage}
        </label>
      </form>
    </div>
  );
}

export default EnrolmentForm;
