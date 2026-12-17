import React, { useState } from 'react';

const Accordion_Task = () => {
  const [open, setOpen] = useState(false);

  return (
    <section id="accordion">
      <h1>Frequently Asked Questions</h1>

      <button onClick={() => setOpen(!open)}>
        What are my skills? {open ? '-' : '+'}
      </button>

      {open && (
        <div>
          <p>
            My skills are Java, HTML, CSS, JavaScript,
            React.js, and SQL.
          </p>
        </div>
      )}
    </section>
  );
};

export default Accordion_Task;