import { BookOpen, TrendingUp, Clock, Calendar, Play, Plus, ChevronRight, FileText, CreditCard, Brain } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";
import { Progress } from "../components/ui/progress";
import { useState } from "react";

export function CourseView() {
  const [expandedMeetings, setExpandedMeetings] = useState<number[]>([1, 2]);

  const course = {
    name: "Algoritma & Pemrograman",
    semester: "Semester 3",
    lecturer: "Dr. Ahmad Fauzi",
    color: "from-indigo-500 to-purple-500",
    progress: 68,
  };

  const stats = [
    { label: "Rekaman", value: "8", icon: Play },
    { label: "Flashcard", value: "45", icon: BookOpen },
    { label: "Soal Latihan", value: "32", icon: TrendingUp },
  ];

  const meetings = [
    {
      id: 1,
      number: 1,
      title: "Pengenalan Algoritma & Flowchart",
      date: "23 Feb 2026",
      materials: [
        { id: 1, type: "recording", title: "Rekaman Kuliah - Pengenalan Algoritma", duration: "1:23:45" },
        { id: 2, type: "recording", title: "Diskusi - Praktik Flowchart", duration: "0:45:20" },
        { id: 3, type: "summary", title: "Ringkasan Materi", pages: 5 },
        { id: 4, type: "flashcard", title: "Flashcard Set", count: 12 },
      ]
    },
    {
      id: 2,
      number: 2,
      title: "Struktur Kontrol: Percabangan",
      date: "20 Feb 2026",
      materials: [
        { id: 5, type: "recording", title: "Rekaman Kuliah - If-Else & Switch", duration: "0:58:30" },
        { id: 6, type: "summary", title: "Ringkasan Materi", pages: 4 },
        { id: 7, type: "flashcard", title: "Flashcard Set", count: 8 },
      ]
    },
    {
      id: 3,
      number: 3,
      title: "Struktur Kontrol: Perulangan",
      date: "18 Feb 2026",
      materials: [
        { id: 8, type: "recording", title: "Rekaman Kuliah - For, While, Do-While", duration: "1:10:20" },
        { id: 9, type: "summary", title: "Ringkasan Materi", pages: 6 },
        { id: 10, type: "flashcard", title: "Flashcard Set", count: 10 },
      ]
    },
    {
      id: 4,
      number: 4,
      title: "Array dan Manipulasi Data",
      date: "15 Feb 2026",
      materials: [
        { id: 11, type: "recording", title: "Rekaman Kuliah - Dasar Array", duration: "1:05:15" },
        { id: 12, type: "summary", title: "Ringkasan Materi", pages: 5 },
        { id: 13, type: "flashcard", title: "Flashcard Set", count: 15 },
      ]
    },
  ];

  const toggleMeeting = (meetingId: number) => {
    setExpandedMeetings(prev => 
      prev.includes(meetingId) 
        ? prev.filter(id => id !== meetingId)
        : [...prev, meetingId]
    );
  };

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case "recording":
        return { icon: Play, color: "from-indigo-500 to-purple-500" };
      case "summary":
        return { icon: FileText, color: "from-cyan-500 to-blue-500" };
      case "flashcard":
        return { icon: CreditCard, color: "from-purple-500 to-pink-500" };
      default:
        return { icon: Brain, color: "from-green-500 to-emerald-500" };
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Course Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard hover={false} className="mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-start justify-between gap-4">
            <div className="flex items-start gap-4 md:gap-6 w-full md:w-auto">
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl md:rounded-3xl bg-gradient-to-br ${course.color} flex items-center justify-center shadow-xl flex-shrink-0`}>
                <BookOpen className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-xl md:text-3xl font-bold mb-2 truncate">{course.name}</h1>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground mb-3 md:mb-4">
                  <span>{course.semester}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>{course.lecturer}</span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs md:text-sm text-muted-foreground">Progress Belajar</span>
                    <span className="text-xs md:text-sm font-semibold text-indigo-600">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2 md:h-3 w-full md:w-64" />
                </div>
              </div>
            </div>
            <AIButton variant="outline" size="sm" className="w-full md:w-auto">
              Edit Mata Kuliah
            </AIButton>
          </div>
        </GlassCard>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 md:gap-4 lg:gap-6 mb-6 md:mb-8">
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
                <div className="flex flex-col md:flex-row items-center md:justify-between gap-2 md:gap-4">
                  <div className="text-center md:text-left">
                    <p className="text-xs md:text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <h3 className="text-xl md:text-3xl font-bold">{stat.value}</h3>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Content Sections */}
      <div className="space-y-4 md:space-y-6">
        {/* Meetings Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-3 md:mb-4">
            <h2 className="text-base md:text-lg lg:text-xl font-semibold">Materi Perkuliahan</h2>
            <AIButton variant="outline" size="sm" className="w-full sm:w-auto">
              <Plus className="w-4 h-4 flex-shrink-0" />
              <span>Tambah Pertemuan</span>
            </AIButton>
          </div>

          <div className="space-y-3 md:space-y-4">
            {meetings.map((meeting, index) => {
              const isExpanded = expandedMeetings.includes(meeting.id);
              
              return (
                <motion.div
                  key={meeting.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <GlassCard hover={false} className="overflow-hidden">
                    {/* Meeting Header */}
                    <button
                      onClick={() => toggleMeeting(meeting.id)}
                      className="w-full flex items-center justify-between p-2 -m-2 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 md:gap-4 min-w-0 flex-1">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-lg md:text-xl font-bold text-white">#{meeting.number}</span>
                        </div>
                        <div className="text-left min-w-0 flex-1">
                          <h3 className="font-semibold text-sm md:text-base lg:text-lg mb-1 truncate">{meeting.title}</h3>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs md:text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                              {meeting.date}
                            </span>
                            <span className="hidden sm:inline">•</span>
                            <span>{meeting.materials.length} materi</span>
                          </div>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0 ml-2"
                      >
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </motion.div>
                    </button>

                    {/* Materials List */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-indigo-500/10 space-y-2 md:space-y-3">
                            {meeting.materials.map((material) => {
                              const { icon: Icon, color } = getMaterialIcon(material.type);
                              
                              return (
                                <div
                                  key={material.id}
                                  className="flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group"
                                >
                                  <div className={`w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
                                    <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-xs md:text-sm mb-0.5 truncate">{material.title}</h4>
                                    <div className="text-xs text-muted-foreground">
                                      {material.type === "recording" && (
                                        <span className="flex items-center gap-1">
                                          <Clock className="w-3 h-3 flex-shrink-0" />
                                          {material.duration}
                                        </span>
                                      )}
                                      {material.type === "summary" && (
                                        <span>{material.pages} halaman</span>
                                      )}
                                      {material.type === "flashcard" && (
                                        <span>{material.count} kartu</span>
                                      )}
                                    </div>
                                  </div>
                                  <AIButton 
                                    variant="outline" 
                                    size="sm"
                                    className="hidden sm:flex opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                                  >
                                    Buka
                                  </AIButton>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-base md:text-lg lg:text-xl font-semibold mb-3 md:mb-4">Aksi Cepat</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            <GlassCard>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-sm md:text-base">Review Flashcard</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">45 kartu siap dipelajari</p>
                </div>
                <AIButton variant="outline" size="sm" className="w-full">
                  Mulai
                </AIButton>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-sm md:text-base">Latihan Soal</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">32 soal tersedia</p>
                </div>
                <AIButton variant="outline" size="sm" className="w-full">
                  Mulai
                </AIButton>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Plus className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-sm md:text-base">Unggah Rekaman</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Tambah materi baru</p>
                </div>
                <AIButton variant="outline" size="sm" className="w-full">
                  Upload
                </AIButton>
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </div>
  );
}