import React, { useRef } from "react";

export default function LogoUpload({ uploadedLogos, setUploadedLogos }) {
  const fileInputRef = useRef();

  const handleFiles = (files) => {
    Array.from(files).forEach(file => {
      if (file.size <= 10 * 1024 * 1024) {
        const id = 'logo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        setUploadedLogos(prev => [...prev, { id, file, status: 'uploaded' }]);
      } else {
        alert("File too large or invalid");
      }
    });
  };

  return (
    <div className="logo-upload mt-4">
      <div
        className="border-2 border-dashed p-4 text-center cursor-pointer"
        onClick={() => fileInputRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
      >
        Drag & Drop or Click to Upload Logos
      </div>
      <input
        type="file"
        multiple
        className="hidden"
        ref={fileInputRef}
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div className="logo-list mt-2 flex flex-wrap gap-2">
        {uploadedLogos.map(logo => (
          <div key={logo.id} className="border p-2 rounded relative">
            {logo.file.name}
            <button
              className="absolute top-0 right-0 text-red-500"
              onClick={() => setUploadedLogos(prev => prev.filter(l => l.id !== logo.id))}
            >×</button>
          </div>
        ))}
      </div>
    </div>
  );
}
