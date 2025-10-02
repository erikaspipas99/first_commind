import React, { useEffect, useState } from "react";

export function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch(() => {
        console.log("Miss student");
      });
  }, []);
  return (
    <div>
      <h2>Student</h2>
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            <p>{s.name}</p>
            <ul>
              {s.courses?.map((course) => (
                <li key={course._id}>{course.name}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
