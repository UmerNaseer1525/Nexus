import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FaFilePdf, FaCheckCircle, FaClock } from 'react-icons/fa';

interface Doc {
  id: number;
  name: string;
  status: 'Draft' | 'In Review' | 'Signed';
}

const DocumentVault: React.FC = () => {
  const [docs, setDocs] = useState<Doc[]>([
    { id: 1, name: "Term_Sheet_v1.pdf", status: "In Review" },
    { id: 2, name: "NDA_Signed.pdf", status: "Signed" }
  ]);

  const onDrop = (acceptedFiles: File[]) => {
    const newDocs: Doc[] = acceptedFiles.map((file, idx) => ({
      id: docs.length + idx + 1,
      name: file.name,
      status: "Draft"
    }));
    setDocs([...docs, ...newDocs]);
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <div className="p-8 max-w-5xl mx-auto min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Document Chamber</h2>
      
      <div {...getRootProps()} className="border-2 border-dashed border-blue-400 bg-blue-50 p-10 text-center rounded-xl cursor-pointer hover:bg-blue-100 transition duration-300">
        <input {...getInputProps()} />
        <p className="text-blue-600 font-medium text-lg">Drag & drop contracts here, or click to select</p>
        <p className="text-sm text-blue-400 mt-2">Supports PDF, DOCX</p>
      </div>

      <div className="mt-8 bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Document Name</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {docs.map((doc) => (
              <tr key={doc.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 flex items-center gap-3 text-gray-700">
                  <FaFilePdf className="text-red-500" /> {doc.name}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full ${
                    doc.status === 'Signed' ? 'bg-green-100 text-green-800' :
                    doc.status === 'Draft' ? 'bg-gray-100 text-gray-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {doc.status === 'Signed' && <FaCheckCircle size={10} />}
                    {doc.status === 'In Review' && <FaClock size={10} />}
                    {doc.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline">Preview</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentVault;