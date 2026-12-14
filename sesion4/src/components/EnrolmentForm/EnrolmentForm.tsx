import { useEffect, useRef } from "react";
import "./EnrolmentForm.css";

interface EnrolmentFormProps {
  chosenProgram: string;
  editingStudentID: string | undefined;
  firstName: string;
  lastName: string;
  welcomeMessage: string;
  btnTitle: string;
  action: (datos: FormData) => void;
  pendiente: boolean;
  error: string | null;
  guardados: number;
  onFirstNameChanged: (value: string) => void;
  onLastNameChanged: (value: string) => void;
  onCancel: () => void;
}

function EnrolmentForm(props: EnrolmentFormProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (props.guardados > 0) {
      nameInputRef.current?.focus();
    }
  }, [props.guardados]);

  const handleCancel = () => {
    props.onCancel();
    nameInputRef.current?.focus();
  };

  return (
    <div>
      <form
        className="enrolForm"
        action={props.action}
        aria-busy={props.pendiente}
      >
        <h2>Datos del Estudiante - {props.chosenProgram}</h2>

        <input
          type="hidden"
          name="studentId"
          value={props.editingStudentID ?? ""}
        />

        <input type="hidden" name="program" value={props.chosenProgram} />

        <label htmlFor="fname">Nombre:</label>
        <input
          id="fname"
          type="text"
          name="fname"
          ref={nameInputRef}
          value={props.firstName}
          readOnly={props.pendiente}
          aria-invalid={Boolean(props.error)}
          aria-describedby={props.error ? "formError" : undefined}
          onChange={(event) => props.onFirstNameChanged(event.target.value)}
        />

        <br />

        <label htmlFor="lname">Apellidos:</label>
        <input
          id="lname"
          type="text"
          name="lname"
          value={props.lastName}
          readOnly={props.pendiente}
          onChange={(event) => props.onLastNameChanged(event.target.value)}
        />

        <br />
        <br />

        <input
          type="submit"
          disabled={props.pendiente}
          value={props.pendiente ? "Guardando..." : props.btnTitle}
        />

        <button type="button" disabled={props.pendiente} onClick={handleCancel}>
          Cancelar
        </button>

        {props.error && (
          <p id="formError" className="formError" role="alert">
            {props.error}
          </p>
        )}

        {!props.error && (
          <label id="welcomeMessage" className="message">
            {props.welcomeMessage}
          </label>
        )}
      </form>
    </div>
  );
}

export default EnrolmentForm;
