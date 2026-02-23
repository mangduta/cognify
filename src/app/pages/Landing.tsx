import { Link } from "react-router";
import { Brain, Upload, Sparkles, BookOpen, FileText, Search, ArrowRight, Zap, Shield, Clock } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";
import { AIWaveform } from "../components/AIWaveform";

export function Landing() {
  const features = [
    {
      icon: BookOpen,
      title: "Catatan Pintar",
      description: "AI mengubah rekaman kuliah menjadi catatan terstruktur dan mudah dipahami",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: FileText,
      title: "Mode Ujian",
      description: "Generate soal latihan otomatis dari materi kuliah untuk persiapan ujian",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Search,
      title: "Knowledge Hub",
      description: "Cari dan akses semua materi kuliah dengan AI search yang powerful",
      color: "from-purple-500 to-pink-500",
    },
  ];

  const stats = [
    { icon: Zap, value: "10x", label: "Lebih Cepat" },
    { icon: Shield, value: "100%", label: "Akurat" },
    { icon: Clock, value: "24/7", label: "Siap Membantu" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 dark:from-slate-950 dark:via-indigo-950/50 dark:to-purple-950/30 overflow-hidden">
      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-xl shadow-indigo-500/50">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Cognify
              </h1>
              <p className="text-xs text-muted-foreground">AI Academic Copilot</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/login">
              <AIButton variant="outline">Masuk</AIButton>
            </Link>
            <Link to="/register">
              <AIButton variant="primary" glow>Mulai Gratis</AIButton>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Background decorations */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: "1s" }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-950/30 border border-indigo-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Powered by Advanced AI
            </span>
          </div>

          <h1 className="text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Ubah Rekaman Kuliah
            </span>
            <br />
            <span className="text-slate-900 dark:text-white">
              Jadi Pengetahuan
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Platform AI yang mengubah rekaman kuliah menjadi catatan pintar, flashcard, dan soal latihan dalam hitungan detik
          </p>

          <div className="flex items-center justify-center gap-4 mb-16">
            <Link to="/register">
              <AIButton variant="primary" size="lg" glow>
                <Upload className="w-5 h-5 mr-2" />
                Unggah Rekaman
              </AIButton>
            </Link>
            <Link to="/login">
              <AIButton variant="outline" size="lg">
                Coba Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </AIButton>
            </Link>
          </div>

          {/* AI Processing Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <GlassCard className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between gap-8">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm text-muted-foreground">AI sedang memproses...</span>
                  </div>
                  <AIWaveform className="mb-4" />
                  <div className="space-y-2">
                    <div className="h-3 bg-indigo-200 dark:bg-indigo-900/30 rounded-full w-full" />
                    <div className="h-3 bg-indigo-200 dark:bg-indigo-900/30 rounded-full w-4/5" />
                    <div className="h-3 bg-indigo-200 dark:bg-indigo-900/30 rounded-full w-3/5" />
                  </div>
                </div>
                <div className="flex-1 text-left border-l border-indigo-500/20 pl-8">
                  <h4 className="font-semibold mb-3 text-indigo-600">Output AI:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2" />
                      <p className="text-sm text-muted-foreground">Ringkasan materi kuliah</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-500 mt-2" />
                      <p className="text-sm text-muted-foreground">15 flashcard dibuat</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2" />
                      <p className="text-sm text-muted-foreground">20 soal latihan tersedia</p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
              >
                <GlassCard hover={false} className="text-center">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-indigo-600" />
                  <h3 className="text-3xl font-bold mb-1 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.value}
                  </h3>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Fitur Unggulan
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Semua yang kamu butuhkan untuk belajar lebih efektif
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <GlassCard className="h-full">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <GlassCard hover={false} className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            Siap Meningkatkan Cara Belajarmu?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Bergabung dengan ribuan mahasiswa yang sudah belajar lebih efektif dengan Cognify
          </p>
          <Link to="/register">
            <AIButton variant="primary" size="lg" glow>
              Mulai Sekarang - Gratis
              <ArrowRight className="w-5 h-5 ml-2" />
            </AIButton>
          </Link>
        </GlassCard>
      </section>

      {/* Footer */}
      <footer className="border-t border-indigo-500/10 py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 Cognify. AI Academic Copilot untuk Mahasiswa Indonesia.</p>
      </footer>
    </div>
  );
}