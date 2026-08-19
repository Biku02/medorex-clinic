import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { UploadCloud, FileText, X, CheckCircle2 } from "lucide-react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Button from "../../components/common/Button";

export default function Prescription() {
  const [files, setFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const addFiles = (fileList) => {
    const newFiles = Array.from(fileList)
      .filter((f) => f.type.startsWith("image/") || f.type === "application/pdf")
      .map((f) => ({ file: f, name: f.name, size: (f.size / 1024).toFixed(0), preview: f.type.startsWith("image/") ? URL.createObjectURL(f) : null }));
    if (newFiles.length === 0) {
      toast.error("Please upload image or PDF files only");
      return;
    }
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  };

  const removeFile = (idx) => setFiles((prev) => prev.filter((_, i) => i !== idx));

  const handleSubmit = () => {
    if (files.length === 0) {
      toast.error("Please upload at least one prescription file");
      return;
    }
    setSubmitted(true);
    toast.success("Prescription submitted successfully!");
  };

  if (submitted) {
    return (
      <div className="container-app py-16 flex flex-col items-center text-center max-w-lg mx-auto">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 size={40} className="text-success" />
        </div>
        <h1 className="text-2xl font-bold text-navy mb-2">Prescription received!</h1>
        <p className="text-sm text-navy-400 mb-8">
          Our licensed pharmacist will review your prescription and confirm your order details within 30 minutes.
        </p>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate("/medicines")}>Continue Shopping</Button>
          <Button onClick={() => navigate("/profile")}>Go to Profile</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-8 max-w-2xl mx-auto">
      <Breadcrumb items={[{ label: "Upload Prescription" }]} />
      <h1 className="text-2xl font-bold text-navy sm:text-3xl mb-1">Upload Prescription</h1>
      <p className="text-sm text-navy-400 mb-8">
        Upload a clear photo or PDF of your prescription and our pharmacist team will prepare your order accordingly.
      </p>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center gap-3 rounded-xl2 border-2 border-dashed p-10 text-center transition-colors ${
          dragOver ? "border-primary-500 bg-primary-50" : "border-navy-200 bg-white"
        }`}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-50">
          <UploadCloud size={28} className="text-primary-600" />
        </div>
        <p className="font-semibold text-navy">Drag & drop your prescription here</p>
        <p className="text-sm text-navy-400">or click below to browse (JPG, PNG, PDF — max 10MB each)</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,application/pdf"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
        <Button variant="outline" onClick={() => inputRef.current?.click()}>
          Browse Files
        </Button>
      </div>

      {files.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold text-navy">Uploaded Files ({files.length})</h3>
          {files.map((f, idx) => (
            <div key={idx} className="flex items-center gap-3 rounded-xl border border-navy-50 bg-white p-3 shadow-card">
              {f.preview ? (
                <img src={f.preview} alt="" className="h-12 w-12 rounded-lg object-cover" />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50">
                  <FileText size={20} className="text-primary-600" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-navy">{f.name}</p>
                <p className="text-xs text-navy-400">{f.size} KB</p>
              </div>
              <button onClick={() => removeFile(idx)} aria-label={`Remove ${f.name}`} className="p-1.5 text-navy-300 hover:text-danger">
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      <Button fullWidth className="mt-8" onClick={handleSubmit} disabled={files.length === 0}>
        Submit Prescription
      </Button>
    </div>
  );
}
