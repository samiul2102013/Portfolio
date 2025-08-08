// src/services/api.js
export const getProjects = async () => {
  const response = await fetch("http://127.0.0.1:8000/api/projects/");
  const data = await response.json();
  return data;
};
