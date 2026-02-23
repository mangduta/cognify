import { useState } from "react";
import { Brain, Search, Send, Sparkles, Calendar, BookOpen, Filter, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";
import { AIWaveform } from "../components/AIWaveform";

export function KnowledgeHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([
    {
      role: "assistant",
      content: "Halo! Saya AI Assistant Cognify. Tanyakan apa saja tentang materi kuliah yang sudah kamu unggah.",
    },
  ]);

  const knowledgeItems = [
    {
      id: 1,
      title: "Algoritma Sorting - Bubble Sort",
      course: "Algoritma & Pemrograman",
      type: "Catatan",
      date: "23 Feb 2026",
      excerpt: "Bubble Sort adalah algoritma sorting yang membandingkan elemen bersebelahan...",
    },
    {
      id: 2,
      title: "Binary Search Tree Operations",
      course: "Struktur Data",
      type: "Catatan",
      date: "22 Feb 2026",
      excerpt: "BST memiliki properti khusus dimana node kiri lebih kecil dari parent...",
    },
    {
      id: 3,
      title: "Neural Networks Introduction",
      course: "Kecerdasan Buatan",
      type: "Catatan",
      date: "21 Feb 2026",
      excerpt: "Neural networks terinspirasi dari cara kerja otak manusia...",
    },
    {
      id: 4,
      title: "SQL JOIN Operations",
      course: "Basis Data",
      type: "Catatan",
      date: "20 Feb 2026",
      excerpt: "JOIN digunakan untuk menggabungkan data dari dua atau lebih tabel...",
    },
  ];

  const courses = ["all", "Algoritma & Pemrograman", "Struktur Data", "Kecerdasan Buatan", "Basis Data"];

  const filteredItems = selectedCourse === "all"
    ? knowledgeItems
    : knowledgeItems.filter(item => item.course === selectedCourse);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    setMessages([...messages, 
      { role: "user", content: chatInput },
      { role: "assistant", content: "Berdasarkan catatan kuliah kamu tentang Algoritma Sorting, Bubble Sort memiliki kompleksitas waktu O(n²) pada worst case karena melakukan perbandingan pada setiap elemen..." }
    ]);
    setChatInput("");
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">Knowledge Hub</h1>
        <p className="text-muted-foreground">
          Cari dan tanyakan apa saja tentang materi kuliah dengan AI
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Side - Search & Knowledge Base */}
        <div className="lg:col-span-2 space-y-6">
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard hover={false}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari materi, topik, atau konsep..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none text-lg"
                />
              </div>
            </GlassCard>
          </motion.div>

          {/* Filter */}
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">Semua Mata Kuliah</option>
              {courses.filter(c => c !== "all").map((course) => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>

          {/* Knowledge Items */}
          <div className="space-y-4">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <GlassCard>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium">
                          {item.type}
                        </span>
                        <span className="text-sm text-muted-foreground">{item.course}</span>
                      </div>
                      <h3 className="font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.excerpt}</p>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                        <AIButton variant="outline" size="sm">
                          Buka
                        </AIButton>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side - AI Chat */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="sticky top-6"
          >
            <GlassCard hover={false} className="h-[calc(100vh-10rem)]">
              <div className="flex flex-col h-full">
                {/* Chat Header */}
                <div className="flex items-center gap-3 pb-4 border-b border-indigo-500/10">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">AI Assistant</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs text-muted-foreground">Online</span>
                    </div>
                  </div>
                  <Sparkles className="w-6 h-6 text-indigo-600" />
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto py-6 space-y-4 px-1">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl p-4 ${
                          message.role === "user"
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                            : "bg-slate-100 dark:bg-slate-800"
                        }`}
                      >
                        <p className="text-sm md:text-base leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <div className="pt-4 border-t border-indigo-500/10">
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      placeholder="Tanya AI tentang materi..."
                      className="flex-1 px-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none text-sm md:text-base"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSendMessage}
                      className="w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30"
                    >
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    AI akan menjawab berdasarkan materi yang kamu unggah
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}