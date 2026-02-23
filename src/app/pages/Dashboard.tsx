import { Link } from "react-router";
import { Upload, CreditCard, FileText, TrendingUp, Clock, Play, Plus, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";
import { Progress } from "../components/ui/progress";

export function Dashboard() {
  const recentRecordings = [
    {
      id: "1",
      title: "Algoritma Sorting",
      course: "Algoritma & Pemrograman",
      date: "2 jam lalu",
      duration: "1:23:45",
      status: "completed",
      progress: 100,
    },
    {
      id: "2",
      title: "Binary Search Tree",
      course: "Struktur Data",
      date: "1 hari lalu",
      duration: "0:58:30",
      status: "completed",
      progress: 100,
    },
    {
      id: "3",
      title: "Neural Networks Intro",
      course: "Kecerdasan Buatan",
      date: "2 hari lalu",
      duration: "1:45:20",
      status: "processing",
      progress: 65,
    },
  ];

  const quickStats = [
    { label: "Rekaman", value: "24", change: "+3 minggu ini", color: "from-indigo-500 to-purple-500" },
    { label: "Flashcard", value: "156", change: "+12 baru", color: "from-cyan-500 to-blue-500" },
    { label: "Soal Latihan", value: "89", change: "+8 baru", color: "from-purple-500 to-pink-500" },
    { label: "Jam Belajar", value: "47", change: "+5.5 jam", color: "from-orange-500 to-red-500" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-4 md:mb-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">
            Selamat datang kembali! 👋
          </h1>
          <p className="text-sm text-muted-foreground">
            Mari lanjutkan perjalanan belajarmu hari ini
          </p>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 lg:gap-4 mb-4 md:mb-6">
        {quickStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <GlassCard className="relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-12 md:w-20 h-12 md:h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-4 md:-mr-6 -mt-4 md:-mt-6`} />
              <div className="relative">
                <p className="text-xs text-muted-foreground mb-0.5 md:mb-1">{stat.label}</p>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-0.5 md:mb-1">{stat.value}</h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span className="truncate">{stat.change}</span>
                </p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mb-4 md:mb-6"
      >
        <GlassCard hover={false}>
          <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Aksi Cepat</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            <Link to="/app/upload">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white cursor-pointer"
              >
                <Upload className="w-5 h-5 md:w-6 md:h-6 mb-2 flex-shrink-0" />
                <h4 className="font-semibold mb-1 text-sm md:text-base">Unggah Rekaman</h4>
                <p className="text-xs md:text-sm opacity-90">Mulai proses AI</p>
              </motion.div>
            </Link>

            <Link to="/app/exam">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white cursor-pointer"
              >
                <FileText className="w-5 h-5 md:w-6 md:h-6 mb-2 flex-shrink-0" />
                <h4 className="font-semibold mb-1 text-sm md:text-base">Buat Latihan Soal</h4>
                <p className="text-xs md:text-sm opacity-90">Generate soal baru</p>
              </motion.div>
            </Link>

            <Link to="/app/flashcards">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white cursor-pointer"
              >
                <CreditCard className="w-5 h-5 md:w-6 md:h-6 mb-2 flex-shrink-0" />
                <h4 className="font-semibold mb-1 text-sm md:text-base">Review Flashcard</h4>
                <p className="text-xs md:text-sm opacity-90">Ulangi materi</p>
              </motion.div>
            </Link>
          </div>
        </GlassCard>
      </motion.div>

      {/* Recent Recordings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-3 md:mb-4">
          <h2 className="text-base md:text-lg lg:text-xl font-semibold">Rekaman Terbaru</h2>
          <Link to="/app/upload" className="w-full sm:w-auto">
            <AIButton variant="outline" size="sm" className="w-full sm:w-auto">
              <Plus className="w-4 h-4 flex-shrink-0" />
              <span>Tambah Baru</span>
            </AIButton>
          </Link>
        </div>

        <div className="space-y-3 md:space-y-4">
          {recentRecordings.map((recording, index) => (
            <motion.div
              key={recording.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
            >
              <Link to={`/app/recording/${recording.id}`}>
                <GlassCard>
                  <div className="flex items-start md:items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <Play className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold mb-1 truncate text-sm md:text-base">{recording.title}</h3>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs md:text-sm text-muted-foreground">
                        <span className="flex items-center gap-1 truncate">
                          <BookOpen className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                          <span className="truncate">{recording.course}</span>
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                          {recording.date}
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <span className="hidden sm:inline">{recording.duration}</span>
                      </div>
                      {recording.status === "processing" && (
                        <div className="mt-2 md:mt-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-indigo-600">Memproses...</span>
                            <span className="text-muted-foreground">{recording.progress}%</span>
                          </div>
                          <Progress value={recording.progress} className="h-1.5" />
                        </div>
                      )}
                    </div>

                    {recording.status === "completed" && (
                      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">
                        <div className="px-2 md:px-3 py-1 rounded-full bg-green-100 dark:bg-green-950/30 text-green-600 dark:text-green-400 text-xs font-medium whitespace-nowrap">
                          Selesai
                        </div>
                        <AIButton variant="outline" size="sm" className="hidden sm:flex">
                          Lihat Hasil
                        </AIButton>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}