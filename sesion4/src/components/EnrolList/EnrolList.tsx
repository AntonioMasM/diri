import "./EnrolList.css";
import { useEffect, useState } from "react";
import type { Student } from "../../entities/Student";
import {
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridBody,
  DataGridRow,
  DataGridCell,
  createTableColumn,
  type TableColumnDefinition,
} from "@fluentui/react-components";

interface EnrolListProps {
  student?: Student;
}

const columns: TableColumnDefinition<Student>[] = [
  createTableColumn<Student>({
    columnId: "firstName",
    renderHeaderCell: () => "Nombre",
    renderCell: (item) => item.firstName,
  }),
  createTableColumn<Student>({
    columnId: "lastName",
    renderHeaderCell: () => "Apellidos",
    renderCell: (item) => item.lastName,
  }),
  createTableColumn<Student>({
    columnId: "program",
    renderHeaderCell: () => "Estudios",
    renderCell: (item) => item.program,
  }),
];

function EnrolList(props: EnrolListProps) {
  const [items, setItems] = useState<Student[]>([]);

  useEffect(() => {
    if (props.student) {
      const currentID = props.student.id;

      if (currentID === undefined) {
        const student: Student = {
          ...props.student,
          id: crypto.randomUUID(),
        };

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems((prev) => [...prev, student]);
      }
    }
  }, [props.student]);

  return (
    <div className="enrolList">
      <DataGrid items={items} columns={columns} getRowId={(item) => item.id!}>
        <DataGridHeader>
          <DataGridRow>
            {({ renderHeaderCell }) => (
              <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
            )}
          </DataGridRow>
        </DataGridHeader>

        <DataGridBody<Student>>
          {({ item, rowId }) => (
            <DataGridRow<Student> key={rowId}>
              {({ renderCell }) => (
                <DataGridCell>{renderCell(item)}</DataGridCell>
              )}
            </DataGridRow>
          )}
        </DataGridBody>
      </DataGrid>
    </div>
  );
}

export default EnrolList;
