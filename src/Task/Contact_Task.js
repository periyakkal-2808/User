import React from 'react';

const Contact_Task = () => {
  return (
    <section id="contact">
      <h1>Contact Me</h1>

      <p>Name: Periyakkal S</p>

      <p>Email: your-email@example.com</p>

      <p>Department: Computer Science Engineering</p>

      <button
        onClick={() => {
          window.location.href = 'mailto:your-email@example.com';
        }}
      >
        Send Email
      </button>
    </section>
  );
};

export default Contact_Task;