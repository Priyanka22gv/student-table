import React from "react";

function StudentTable({ students, deleteStudent, editStudent }) {

  return (

   <table className="student-table">

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>

{students.length === 0 ? (
  <tr>
    <td colSpan="4">No Students Added</td>
  </tr>
) : (

students.map((student, index) => (

<tr key={index}>
<td>{student.name}</td>
<td>{student.email}</td>
<td>{student.age}</td>

<td>
<button className="edit" onClick={() => editStudent(index)}>Edit</button>
<button className="delete" onClick={() => deleteStudent(index)}>Delete</button>
</td>

</tr>

))

)}

</tbody>

    </table>

  );
}

export default StudentTable;