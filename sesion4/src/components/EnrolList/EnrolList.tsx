import "./EnrolList.css";
import type { Student } from "../../entities/Student";
import { MdEdit, MdDelete } from "react-icons/md";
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
  students: Student[];
  onStudentRemoved: (student: Student) => void;
  onStudentEditing: (student: Student) => void;
}

function EnrolList(props: EnrolListProps) {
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
    createTableColumn<Student>({
      columnId: "actions",
      renderHeaderCell: () => "Acciones",
      renderCell: (item) => (
        <div>
          <MdEdit
            style={{
              cursor: "pointer",
              marginRight: "10px",
            }}
            onClick={() => props.onStudentEditing(item)}
          />

          <MdDelete
            style={{ cursor: "pointer" }}
            onClick={() => props.onStudentRemoved(item)}
          />
        </div>
      ),
    }),
  ];

  return (
    <div className="enrolList">
      <DataGrid
        items={props.students}
        columns={columns}
        getRowId={(item) => item.id!}
      >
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
