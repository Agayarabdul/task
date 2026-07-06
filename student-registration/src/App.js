import { useState } from "react";
import "./App.css";

import StudentForm from "./components/StudentForm";
import StudentInfo from "./components/StudentInfo";

function App() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [score, setScore] = useState("");
  const [image, setImage] = useState("");

  const handleImage = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      name.trim() === "" ||
      surname.trim() === "" ||
      birthdate === "" ||
      score === ""
    ) {
      alert("Please fill all fields!");
      return;
    }

    if (score < 0 || score > 100) {
      alert("Score must be between 0 and 100!");
      return;
    }

    alert("Student registered successfully!");
  };

  const handleReset = () => {
    setName("");
    setSurname("");
    setBirthdate("");
    setScore("");
    setImage("");
  };

  return (
    <div className="container">
      <StudentForm
        name={name}
        setName={setName}
        surname={surname}
        setSurname={setSurname}
        birthdate={birthdate}
        setBirthdate={setBirthdate}
        score={score}
        setScore={setScore}
        handleImage={handleImage}
        handleSubmit={handleSubmit}
        handleReset={handleReset}
      />

      <StudentInfo
        name={name}
        surname={surname}
        birthdate={birthdate}
        score={score}
        image={image}
      />
    </div>
  );
}

export default App;