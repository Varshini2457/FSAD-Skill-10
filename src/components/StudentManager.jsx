import { useState } from 'react';
import '../StudentManager.css';

const initialStudents = [
  { id: 'S001', name: 'Alice Adams', course: 'Mathematics' },
  { id: 'S002', name: 'Brian Baker', course: 'Physics' },
  { id: 'S003', name: 'Carla Chen', course: 'Computer Science' },
  { id: 'S004', name: 'David Diaz', course: 'Biology' },
  { id: 'S005', name: 'Emma Evans', course: 'History' },
];

export default function StudentManager() {
  const [students, setStudents] = useState(initialStudents);
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  const handleChange = (key) => (event) => {
    const value = event.target.value;
    setNewStudent((prev) => ({ ...prev, [key]: value }));
  };

  const handleAdd = () => {
    const trimmedId = newStudent.id.trim();
    const trimmedName = newStudent.name.trim();
    const trimmedCourse = newStudent.course.trim();

    if (!trimmedId || !trimmedName || !trimmedCourse) {
      return;
    }

    setStudents((prev) => [
      ...prev,
      { id: trimmedId, name: trimmedName, course: trimmedCourse },
    ]);

    setNewStudent({ id: '', name: '', course: '' });
  };

  const handleDelete = (idToDelete) => {
    setStudents((prev) => prev.filter((student) => student.id !== idToDelete));
  };

  return (
    <div className="student-manager">
      <section className="card">
        <h2>Add a new student</h2>

        <div className="form-row">
          <label>
            ID
            <input
              value={newStudent.id}
              onChange={handleChange('id')}
              placeholder="e.g. S006"
            />
          </label>

          <label>
            Name
            <input
              value={newStudent.name}
              onChange={handleChange('name')}
              placeholder="e.g. John Doe"
            />
          </label>

          <label>
            Course
            <input
              value={newStudent.course}
              onChange={handleChange('course')}
              placeholder="e.g. English"
            />
          </label>
        </div>

        <button className="primary" onClick={handleAdd} type="button">
          Add Student
        </button>
      </section>

      <section className="card">
        <h2>Student List</h2>
        {students.length === 0 ? (
          <p className="empty">No students available</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>
                    <button
                      className="danger"
                      onClick={() => handleDelete(student.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
