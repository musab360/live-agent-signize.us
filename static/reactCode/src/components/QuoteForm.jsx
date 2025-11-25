import React, { useState, useEffect } from "react";
import LogoUpload from "./LogoUpload";

export default function QuoteForm({ sessionId, userEmail, onSubmit }) {
  const [formData, setFormData] = useState({
    width: '', height: '', materialPreference: '', illumination: '',
    installationSurface: '', cityState: '', budget: '', placement: '',
    deadline: '', additionalNotes: ''
  });
  const [uploadedLogos, setUploadedLogos] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData, uploadedLogos };
    onSubmit(data);
  };

  return (
    <div className="quote-modal fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <form className="bg-white p-4 rounded w-full max-w-xl" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold mb-4">Quote Request</h2>

        <div className="grid grid-cols-2 gap-2">
          <input type="text" placeholder="Width" name="width" value={formData.width} onChange={handleChange} className="border p-2 rounded"/>
          <input type="text" placeholder="Height" name="height" value={formData.height} onChange={handleChange} className="border p-2 rounded"/>
        </div>

        <input type="text" placeholder="Material" name="materialPreference" value={formData.materialPreference} onChange={handleChange} className="border p-2 rounded mt-2"/>
        <input type="text" placeholder="Illumination" name="illumination" value={formData.illumination} onChange={handleChange} className="border p-2 rounded mt-2"/>
        <input type="text" placeholder="Installation Surface" name="installationSurface" value={formData.installationSurface} onChange={handleChange} className="border p-2 rounded mt-2"/>
        <input type="text" placeholder="City/State" name="cityState" value={formData.cityState} onChange={handleChange} className="border p-2 rounded mt-2"/>
        <input type="text" placeholder="Budget" name="budget" value={formData.budget} onChange={handleChange} className="border p-2 rounded mt-2"/>
        <input type="text" placeholder="Placement" name="placement" value={formData.placement} onChange={handleChange} className="border p-2 rounded mt-2"/>
        <input type="text" placeholder="Deadline" name="deadline" value={formData.deadline} onChange={handleChange} className="border p-2 rounded mt-2"/>
        <textarea placeholder="Additional Notes" name="additionalNotes" value={formData.additionalNotes} onChange={handleChange} className="border p-2 rounded mt-2"/>

        <LogoUpload uploadedLogos={uploadedLogos} setUploadedLogos={setUploadedLogos} />

        <button type="submit" className="mt-4 bg-blue-500 text-white p-2 rounded w-full">Submit Quote</button>
      </form>
    </div>
  );
}
