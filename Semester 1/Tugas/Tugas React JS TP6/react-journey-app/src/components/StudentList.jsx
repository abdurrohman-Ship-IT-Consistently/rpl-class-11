import students from "../data/studentData";
import StudentProfile from "./StudentProfile";

function StudentList() {
  return (
    <section>
      <h2>Daftar Siswa</h2>
      <div className="student-list">
        {students.map((student) => (
          <StudentProfile key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}

export default StudentList;