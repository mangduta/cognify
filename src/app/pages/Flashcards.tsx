import { useState } from "react";
import { CreditCard, TrendingUp, Filter, Plus } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";

export function Flashcards() {
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [isFlipped, setIsFlipped] = useState<number | null>(null);

  const flashcardSets = [
    {
      id: 1,
      course: "Algoritma & Pemrograman",
      title: "Algoritma Sorting",
      count: 12,
      mastered: 8,
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: 2,
      course: "Struktur Data",
      title: "Binary Search Tree",
      count: 15,
      mastered: 10,
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: 3,
      course: "Kecerdasan Buatan",
      title: "Neural Networks",
      count: 20,
      mastered: 5,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      course: "Basis Data",
      title: "SQL Queries",
      count: 18,
      mastered: 15,
      color: "from-orange-500 to-red-500",
    },
  ];

  const courses = ["all", "Algoritma & Pemrograman", "Struktur Data", "Kecerdasan Buatan", "Basis Data"];

  const filteredSets = selectedCourse === "all"
    ? flashcardSets
    : flashcardSets.filter(set => set.course === selectedCourse);

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 md:mb-8"
      >
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Flashcard Saya</h1>
        <p className="text-sm md:text-base text-muted-foreground">
          Review dan kuasai materi dengan flashcard interaktif
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Set</p>
                <h3 className="text-3xl font-bold">4</h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Kartu</p>
                <h3 className="text-3xl font-bold">65</h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Dikuasai</p>
                <h3 className="text-3xl font-bold">38</h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Filter & Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none text-sm"
          >
            <option value="all">Semua Mata Kuliah</option>
            {courses.filter(c => c !== "all").map((course) => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
        </div>

        <AIButton variant="primary" className="w-full sm:w-auto">
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Buat Set Baru</span>
          <span className="sm:hidden">Buat Baru</span>
        </AIButton>
      </div>

      {/* Flashcard Sets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSets.map((set, index) => {
          const progress = (set.mastered / set.count) * 100;
          
          return (
            <motion.div
              key={set.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${set.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <CreditCard className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground mb-1">{set.course}</p>
                    <h3 className="text-lg font-semibold mb-2">{set.title}</h3>
                    
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="text-muted-foreground">{set.count} kartu</span>
                      <span className="font-medium text-indigo-600">{set.mastered} dikuasai</span>
                    </div>

                    <div className="mb-4">
                      <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${set.color} transition-all duration-500`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <AIButton variant="primary" size="sm">
                        Mulai Review
                      </AIButton>
                      <AIButton variant="outline" size="sm">
                        Edit
                      </AIButton>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}