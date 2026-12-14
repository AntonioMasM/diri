import type { Student } from "../entities/Student";

export class StudentsModel {
  private students: Student[] = [];

  public getStudents(): Student[] {
    return this.students;
  }

  public saveStudent(student: Student): Student[] {
    if (student.id === undefined) {
      const newStudent: Student = {
        ...student,
        id: crypto.randomUUID(),
      };

      this.students = [...this.students, newStudent];
    } else {
      this.students = this.students.map((current) =>
        current.id === student.id ? { ...student } : current,
      );
    }

    return this.students;
  }

  public removeStudent(id: string): Student[] {
    this.students = this.students.filter((student) => student.id !== id);

    return this.students;
  }
}
