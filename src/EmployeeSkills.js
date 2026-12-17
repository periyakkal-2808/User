function EmployeeSkills({ skills }) {
  return (
    <div>
      <h3>Skills</h3>
      {skills.map((skill) => (
         <p key={skill}>{skill}</p>
        /*<p>{skill}</p>*/
      ))}
    </div>
  );
}

export default EmployeeSkills;