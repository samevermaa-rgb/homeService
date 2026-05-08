"use client";

import { useState } from "react";

export default function Page() {


    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",    

    }); // Placeholder for modal state

    function submitForm(e) { 
        e.preventDefault();

        console.log("Form Data:", form);
        alert("Form submitted! (This is just a placeholder action.)");
    }


  return (
    <div>
      <h1>Enquiry Page</h1>
      <p>This is the enquiry page. The form will be displayed here.</p>

      <form action="#" method="post">
        
        <label htmlFor="name">Name:</label><br />
        <input type="text" id="name" name="name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} /><br /><br />

        <label htmlFor="email">Email:</label><br />
        <input type="email" id="email" name="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} /><br /><br />

        <label htmlFor="phone">Phone:</label><br />
        <input type="tel" id="phone" name="phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} /><br /><br />

        <label htmlFor="service">Select Service:</label><br />
        <select id="service" name="service" value={form.service} onChange={(e) => setForm({...form, service: e.target.value})}  required    >
          <option value="">--Select--</option>
          <option value="cleaning">Cleaning</option>
          <option value="plumbing">Plumbing</option>
          <option value="electrician">Electrician</option>
        </select><br /><br />

        <label htmlFor="message">Message:</label><br />
        <textarea id="message" name="message" rows="4"></textarea><br /><br />

        <button type="submit" onClick={submitForm}>
          Submit
        </button>

      </form>
    </div>
  );
}