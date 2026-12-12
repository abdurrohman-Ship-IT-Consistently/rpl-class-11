function StudentProfile({ student }) {
  return (
    <div className="student-profile">
      <h3>{student.name}</h3>
      <p>Kelas: {student.className}</p>
      <p>Hobi: {student.hobby}</p>
    </div>
  );
}

export default StudentProfile;