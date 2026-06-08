import { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  const handleDeleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management System</h1>
      </header>
      
      <div className="main-content">
        <div className="sidebar">
          <StudentForm onAddStudent={handleAddStudent} />
        </div>
        
        <div className="content-area">
          <SearchBar onSearchChange={setSearchQuery} />
          <StudentList 
            students={filteredStudents} 
            onDeleteStudent={handleDeleteStudent} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;