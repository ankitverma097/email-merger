import { useState } from "react";
import axios from "axios";
import Papa from "papaparse";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [subject, setSubject] = useState("");
  const [template, setTemplate] = useState("");

const handleFile = (e) => {
  const file = e.target.files?.[0];

  if (!file) {
    alert("Please select a file");
    return;
  }

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
   complete: (results) => {
  const cleanData = results.data
    .map((row) => {
      const newRow = {};

      // normalize keys (VERY IMPORTANT)
      Object.keys(row).forEach((key) => {
        const cleanKey = key.trim().toLowerCase();
        newRow[cleanKey] = row[key];
      });

      return {
        name: newRow.name,
        email: newRow.email,
        company: newRow.company
      };
    })
    .filter((user) => user.email && user.name);

  console.log("Parsed Data:", cleanData);
  setUsers(cleanData);
},
    error: (err) => {
      console.error("Parse Error:", err);
    }
  });
};

  const sendEmails = async () => {
    await axios.post("http://localhost:5000/api/mail/send", {
      users,
      subject,
      template
    });

    alert("Emails sent!");
  };

  return (
    <div className="app-container">
      <div className="card">
        <h2 className="title">📧 Mail Merge App</h2>

        <div className="input-group">
          <label className="label">Upload CSV</label>
<input type="file" accept=".csv" onChange={handleFile} />        </div>

        <div className="input-group">
          <label className="label">Email Subject</label>
          <input
            placeholder="Enter subject"
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label className="label">Email Template</label>
          <textarea
            placeholder="Write email using {{Name}} and {{Company}}"
            rows={8}
            onChange={(e) => setTemplate(e.target.value)}
          />
        </div>

        <button onClick={sendEmails}>
          🚀 Send Emails
        </button>
      </div>
    </div>
  );
}

export default App;