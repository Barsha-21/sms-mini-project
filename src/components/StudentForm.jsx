import { useState } from 'react';

const StudentForm = ({ onAddStudent }) => {
  const [student, setStudent] = useState({
    name: '',
    rollNumber: '',
    course: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.name || !student.rollNumber || !student.course) {
      alert('Please fill in all fields');
      return;
    }
    onAddStudent({ ...student, id: Date.now() });
    setStudent({ name: '', rollNumber: '', course: '' });
  };

  return (
    <div className="card">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={student.name}
            onChange={handleChange}
            placeholder="Enter Name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number:</label>
          <input
            type="text"
            id="rollNumber"
            name="rollNumber"
            value={student.rollNumber}
            onChange={handleChange}
            placeholder="Enter Roll Number"
          />
        </div>
        <div className="form-group">
          <label htmlFor="course">Course:</label>
          <input
            type="text"
            id="course"
            name="course"
            value={student.course}
            onChange={handleChange}
            placeholder="Enter Course"
          />
        </div>
        <button type="submit" className="btn-add">Add Student</button>
      </form>
    </div>
  );
};

export default StudentForm;