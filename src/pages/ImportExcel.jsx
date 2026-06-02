import { useState } from "react";

function ImportExcel() {
  const [file, setFile] = useState(null);

  const uploadExcel = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div>
      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={uploadExcel}>
        Upload
      </button>
    </div>
  );
}

export default ImportExcel;