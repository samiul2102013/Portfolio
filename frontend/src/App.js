// src/App.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/projects/");
        console.log("Fetched projects:", res.data);  // Debug: check if this logs
        setProjects(res.data);
      } catch (error) {
        console.error("Failed to fetch projects:", error); // Log error
      }
    };

    fetchProjects();
  }, []);

  return (
    <div>
      <h1>My Projects</h1>
      {projects.length === 0 ? (
        <p>Loading...</p>
      ) : (
        projects.map((project) => (
          <div key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
