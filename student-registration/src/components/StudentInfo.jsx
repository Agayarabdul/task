function StudentInfo({
  name,
  surname,
  birthdate,
  score,
  image,
}) {
  return (
    <div className="right">
      <h2>Student Preview</h2>

      <img
        src={image ? image : "https://via.placeholder.com/180"}
        alt="Student"
      />

      <h3>{name || "Your Name"}</h3>
      <h3>{surname || "Your Surname"}</h3>

      <p>
        <strong>Birthdate:</strong> {birthdate || "Not selected"}
      </p>

      <p>
        <strong>Score:</strong> {score || "0"}
      </p>
    </div>
  );
}

export default StudentInfo;