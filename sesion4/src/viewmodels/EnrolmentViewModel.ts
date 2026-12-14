import type { Student } from "../entities/Student";
import { StudentsModel } from "../models/StudentsModel";

export interface EnrolmentState {
  students: Student[];
  program: string;
  firstName: string;
  lastName: string;
  editingStudentID: string | undefined;
  welcomeMessage: string;
}

export class EnrolmentViewModel {
  private model = new StudentsModel();
  private subscribers: Array<() => void> = [];

  private state: EnrolmentState = {
    students: this.model.getStudents(),
    program: "UG",
    firstName: "",
    lastName: "",
    editingStudentID: undefined,
    welcomeMessage: "",
  };

  public getState(): EnrolmentState {
    return this.state;
  }

  public subscribe(callback: () => void): () => void {
    this.subscribers.push(callback);

    return () => {
      this.subscribers = this.subscribers.filter(
        (subscriber) => subscriber !== callback,
      );
    };
  }

  private notifyChange(): void {
    this.subscribers.forEach((callback) => callback());
  }

  public setProgram(program: string): void {
    this.state = {
      ...this.state,
      program,
    };

    this.notifyChange();
  }

  public setFirstName(firstName: string): void {
    this.state = {
      ...this.state,
      firstName,
    };

    this.notifyChange();
  }

  public setLastName(lastName: string): void {
    this.state = {
      ...this.state,
      lastName,
    };

    this.notifyChange();
  }

  public editStudent(student: Student): void {
    if (student.id === undefined) {
      return;
    }

    this.state = {
      ...this.state,
      program: student.program,
      firstName: student.firstName,
      lastName: student.lastName,
      editingStudentID: student.id,
    };

    this.notifyChange();
  }

  private clearForm(): void {
    this.state = {
      ...this.state,
      firstName: "",
      lastName: "",
      editingStudentID: undefined,
    };
  }

  public cancelEditing(): void {
    this.clearForm();
    this.notifyChange();
  }

  public saveStudent(student: Student): void {
    const students = this.model.saveStudent(student);

    this.state = {
      ...this.state,
      students,
      welcomeMessage: `Bienvenido/a ${student.firstName} ${student.lastName}`,
    };

    this.clearForm();
    this.notifyChange();
  }

  public removeStudent(student: Student): void {
    if (student.id === undefined) {
      return;
    }

    const students = this.model.removeStudent(student.id);

    this.state = {
      ...this.state,
      students,
    };

    if (this.state.editingStudentID === student.id) {
      this.clearForm();
    }

    this.notifyChange();
  }
}
