import { startTransition, useActionState, useEffect, useState } from "react";
import type { EnrolmentViewModel } from "./EnrolmentViewModel";
import type { Student } from "../entities/Student";

type EstadoAccion = {
  error: string | null;
  guardados: number;
};

const estadoInicial: EstadoAccion = {
  error: null,
  guardados: 0,
};

export function useEnrolmentViewModel(viewModel: EnrolmentViewModel) {
  const [state, setState] = useState(() => viewModel.getState());

  useEffect(() => {
    const unsubscribe = viewModel.subscribe(() => {
      setState(viewModel.getState());
    });

    return unsubscribe;
  }, [viewModel]);

  const registrar = async (
    anterior: EstadoAccion,
    datos: FormData | null,
  ): Promise<EstadoAccion> => {
    // Esta llamada permite limpiar el error sin guardar.
    if (datos === null) {
      return {
        ...anterior,
        error: null,
      };
    }

    const firstName = String(datos.get("fname") ?? "").trim();

    const lastName = String(datos.get("lname") ?? "").trim();

    const id = String(datos.get("studentId") ?? "") || undefined;

    const program = String(datos.get("program") ?? "");

    if (firstName.length < 3) {
      return {
        ...anterior,
        error: "El nombre es muy corto",
      };
    }

    const student: Student = {
      id,
      firstName,
      lastName,
      program,
    };

    try {
      // Simulamos un segundo de espera del servidor.
      await new Promise<void>((resolve) => setTimeout(resolve, 1000));

      viewModel.saveStudent(student);

      return {
        error: null,
        guardados: anterior.guardados + 1,
      };
    } catch {
      return {
        ...anterior,
        error: "No se ha podido guardar el estudiante.",
      };
    }
  };

  const [estado, accion, pendiente] = useActionState(registrar, estadoInicial);

  const reiniciarError = () => {
    startTransition(() => {
      accion(null);
    });
  };

  const currentEnrolments = state.students.filter(
    (student) => student.program === state.program,
  ).length;

  const btnTitle =
    state.editingStudentID === undefined ? "Registrar" : "Actualizar";

  return {
    state,
    currentEnrolments,
    btnTitle,
    estado,
    accion,
    pendiente,
    reiniciarError,
  };
}
