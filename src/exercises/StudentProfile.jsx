function StudentCard() {
  return (
    <div>
      <h2>Student Information</h2>

      <p>Name: Kasahun Beyene</p>

      <p>Department: Software Engineering</p>

      <p>University Student</p>
    </div>
  );
}

function StudentProfile() {
  return (
    <div>
      <h1>My React Application</h1>

      <StudentCard />

      <StudentCard />
    </div>
  );
}

export default StudentProfile;