import { useState } from "react";
import { Upload as UploadIcon, FileAudio, CheckCircle, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";
import { AIWaveform } from "../components/AIWaveform";
import { useNavigate } from "react-router";

export function Upload() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const navigate = useNavigate();

  const courses = [
    "Algoritma & Pemrograman",
    "Struktur Data",
    "Basis Data",
    "Kecerdasan Buatan",
    "Pemrograman Web",
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith("audio/")) {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = () => {
    if (!file || !selectedCourse) return;
    
    setIsUploading(true);
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          navigate("/app/recording/1");
        }, 500);
      }
    }, 300);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">Unggah Rekaman Kuliah</h1>
        <p className="text-muted-foreground">
          AI akan memproses rekaman dan mengubahnya menjadi catatan pintar
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <GlassCard hover={false}>
          {/* Course Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-3">
              Pilih Mata Kuliah <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none transition-colors"
            >
              <option value="">-- Pilih Mata Kuliah --</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          {/* Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-3xl p-8 md:p-12 text-center transition-all ${
              isDragging
                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30"
                : file
                ? "border-green-500 bg-green-50 dark:bg-green-950/30"
                : "border-indigo-300 dark:border-indigo-700 hover:border-indigo-500"
            }`}
          >
            {!file ? (
              <>
                <UploadIcon className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-indigo-400" />
                <h3 className="text-lg md:text-xl font-semibold mb-2">
                  Seret file ke sini atau klik untuk memilih
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-6">
                  Format yang didukung: MP3, WAV, M4A, OGG (Maksimal 500 MB)
                </p>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="inline-block cursor-pointer">
                  <div className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all hover:scale-105 active:scale-95">
                    <UploadIcon className="w-5 h-5" />
                    Pilih File
                  </div>
                </label>
              </>
            ) : (
              <div>
                <CheckCircle className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-green-500" />
                <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
                  <FileAudio className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                  <h3 className="text-lg md:text-xl font-semibold break-all">{file.name}</h3>
                </div>
                <p className="text-sm md:text-base text-muted-foreground mb-6">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
                <button
                  onClick={() => setFile(null)}
                  className="text-sm text-muted-foreground hover:text-foreground underline"
                >
                  Ganti file
                </button>
              </div>
            )}
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-500/20">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-3">
                <span className="text-white font-bold">1</span>
              </div>
              <h4 className="font-semibold mb-1">Transkripsi</h4>
              <p className="text-sm text-muted-foreground">
                AI mengubah audio jadi teks
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-500/20">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-3">
                <span className="text-white font-bold">2</span>
              </div>
              <h4 className="font-semibold mb-1">Analisis</h4>
              <p className="text-sm text-muted-foreground">
                Identifikasi poin penting
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-500/20">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-3">
                <span className="text-white font-bold">3</span>
              </div>
              <h4 className="font-semibold mb-1">Generate</h4>
              <p className="text-sm text-muted-foreground">
                Buat catatan & flashcard
              </p>
            </div>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-6 p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-500/20"
            >
              <div className="flex items-center gap-4 mb-4">
                <AIWaveform />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Mengunggah dan memproses...</span>
                    <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="h-full bg-gradient-to-r from-indigo-600 to-purple-600"
                    />
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Proses ini membutuhkan beberapa menit. Kamu bisa meninggalkan halaman ini.
              </p>
            </motion.div>
          )}

          {/* Action Buttons */}
          {!isUploading && (
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 pt-6 border-t border-indigo-500/10">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Pastikan rekaman memiliki kualitas audio yang baik</span>
              </div>
              <AIButton
                variant="primary"
                size="lg"
                onClick={handleUpload}
                disabled={!file || !selectedCourse}
                glow={file && selectedCourse ? true : false}
                className="w-full sm:w-auto"
              >
                Proses dengan AI
              </AIButton>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
}