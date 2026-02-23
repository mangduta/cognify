import { useState } from "react";
import { FileText, Trophy, Clock, Target, Play, Filter } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";

export function ExamMode() {
  const [selectedCourse, setSelectedCourse] = useState("all");

  const examSets = [
    {
      id: 1,
      course: "Algoritma & Pemrograman",
      title: "Quiz: Algoritma Sorting",
      questions: 20,
      duration: "30 menit",
      difficulty: "Menengah",
      lastScore: 85,
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: 2,
      course: "Struktur Data",
      title: "Quiz: Binary Search Tree",
      questions: 15,
      duration: "20 menit",
      difficulty: "Sulit",
      lastScore: null,
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: 3,
      course: "Kecerdasan Buatan",
      title: "Quiz: Neural Networks Basics",
      questions: 25,
      duration: "40 menit",
      difficulty: "Mudah",
      lastScore: 92,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const stats = [
    { label: "Quiz Selesai", value: "12", icon: Trophy, color: "from-yellow-500 to-orange-500" },
    { label: "Rata-rata Skor", value: "87%", icon: Target, color: "from-green-500 to-emerald-500" },
    { label: "Total Soal", value: "240", icon: FileText, color: "from-indigo-500 to-purple-500" },
  ];

  const courses = ["all", "Algoritma & Pemrograman", "Struktur Data", "Kecerdasan Buatan"];

  const filteredSets = selectedCourse === "all"
    ? examSets
    : examSets.filter(set => set.course === selectedCourse);

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-4 md:mb-6"
      >
        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">Mode Ujian</h1>
        <p className="text-sm text-muted-foreground">
          Latih kemampuan dengan soal-soal yang di-generate AI
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 lg:gap-6 mb-4 md:mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <GlassCard>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs md:text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <h3 className="text-2xl md:text-3xl font-bold">{stat.value}</h3>
                  </div>
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 md:mb-6">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="flex-1 sm:flex-none px-3 md:px-4 py-2 rounded-xl md:rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none text-sm md:text-base"
          >
            <option value="all">Semua Mata Kuliah</option>
            {courses.filter(c => c !== "all").map((course) => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
        </div>

        <AIButton variant="primary" className="w-full sm:w-auto">
          <Play className="w-4 h-4 flex-shrink-0" />
          <span>Generate Quiz Baru</span>
        </AIButton>
      </div>

      {/* Exam Sets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-6">
        {filteredSets.map((exam, index) => {
          const difficultyColor = {
            "Mudah": "text-green-600 bg-green-100 dark:bg-green-950/30",
            "Menengah": "text-yellow-600 bg-yellow-100 dark:bg-yellow-950/30",
            "Sulit": "text-red-600 bg-red-100 dark:bg-red-950/30",
          }[exam.difficulty];

          return (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col">
                <div className={`w-full h-20 md:h-24 rounded-xl md:rounded-2xl bg-gradient-to-br ${exam.color} mb-3 md:mb-4 flex items-center justify-center shadow-lg`}>
                  <FileText className="w-10 h-10 md:w-12 md:h-12 text-white" />
                </div>

                <p className="text-xs md:text-sm text-muted-foreground mb-1 md:mb-2">{exam.course}</p>
                <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">{exam.title}</h3>

                <div className="space-y-2 mb-3 md:mb-4 flex-1">
                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Jumlah soal:</span>
                    <span className="font-medium">{exam.questions} soal</span>
                  </div>
                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                      Durasi:
                    </span>
                    <span className="font-medium">{exam.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Tingkat:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColor}`}>
                      {exam.difficulty}
                    </span>
                  </div>
                </div>

                {exam.lastScore && (
                  <div className="mb-3 md:mb-4 p-2.5 md:p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-500/20">
                    <div className="flex items-center justify-between">
                      <span className="text-xs md:text-sm text-muted-foreground">Skor terakhir:</span>
                      <div className="flex items-center gap-2">
                        <Trophy className="w-3 h-3 md:w-4 md:h-4 text-yellow-500" />
                        <span className="text-sm md:text-base font-bold text-indigo-600">{exam.lastScore}%</span>
                      </div>
                    </div>
                  </div>
                )}

                <AIButton variant="primary" size="sm" className="w-full" glow>
                  <Play className="w-4 h-4" />
                  Mulai Quiz
                </AIButton>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}