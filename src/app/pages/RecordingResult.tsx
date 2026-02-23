import { useState } from "react";
import { BookOpen, CreditCard, FileText, Download, Share2, Bookmark, Clock, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function RecordingResult() {
  const [activeTab, setActiveTab] = useState("summary");

  const summary = {
    title: "Algoritma Sorting",
    course: "Algoritma & Pemrograman",
    date: "23 Februari 2026",
    duration: "1:23:45",
    highlights: [
      "Bubble Sort memiliki kompleksitas waktu O(n²) pada worst case",
      "Quick Sort menggunakan teknik divide and conquer",
      "Merge Sort selalu memiliki kompleksitas O(n log n)",
      "Selection Sort melakukan minimal swap dibanding Bubble Sort",
      "Insertion Sort efisien untuk data yang hampir terurut",
    ],
    keyTerms: [
      { term: "Time Complexity", definition: "Ukuran efisiensi algoritma berdasarkan waktu eksekusi" },
      { term: "Space Complexity", definition: "Ukuran memori yang dibutuhkan algoritma" },
      { term: "Divide and Conquer", definition: "Teknik pemecahan masalah menjadi sub-masalah" },
      { term: "In-place Sorting", definition: "Sorting yang tidak membutuhkan array tambahan" },
    ],
  };

  const flashcards = [
    { id: 1, front: "Apa itu Bubble Sort?", back: "Algoritma sorting yang membandingkan elemen bersebelahan dan menukarnya jika urutannya salah" },
    { id: 2, front: "Kompleksitas Quick Sort?", back: "Best: O(n log n), Worst: O(n²), Average: O(n log n)" },
    { id: 3, front: "Kapan menggunakan Insertion Sort?", back: "Ketika data hampir terurut atau jumlah data kecil" },
    { id: 4, front: "Keunggulan Merge Sort?", back: "Stabil dan selalu O(n log n), cocok untuk data besar" },
  ];

  const quizQuestions = [
    {
      id: 1,
      question: "Algoritma sorting mana yang paling efisien untuk data besar?",
      options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
      correct: 2,
    },
    {
      id: 2,
      question: "Apa kompleksitas waktu worst case dari Bubble Sort?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      correct: 2,
    },
    {
      id: 3,
      question: "Algoritma mana yang menggunakan teknik divide and conquer?",
      options: ["Bubble Sort", "Quick Sort", "Selection Sort", "Insertion Sort"],
      correct: 1,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-950/30 text-green-600 dark:text-green-400 text-sm font-medium">
                Selesai Diproses
              </div>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                {summary.course}
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-2">{summary.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {summary.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {summary.duration}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <AIButton variant="outline" size="sm">
              <Share2 className="w-4 h-4" />
              Bagikan
            </AIButton>

            <AIButton variant="outline" size="sm">
              <Download className="w-4 h-4" />
              Export
            </AIButton>
            <AIButton variant="ghost" size="sm">
              <Bookmark className="w-4 h-4" />
            </AIButton>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="summary" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Ringkasan
            </TabsTrigger>
            <TabsTrigger value="flashcards" className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Flashcard ({flashcards.length})
            </TabsTrigger>
            <TabsTrigger value="quiz" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Soal Ujian ({quizQuestions.length})
            </TabsTrigger>
          </TabsList>

          {/* Summary Tab */}
          <TabsContent value="summary">
            <div className="space-y-6">
              {/* AI Summary */}
              <GlassCard hover={false}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold">Ringkasan AI</h2>
                </div>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    Kuliah ini membahas berbagai algoritma sorting yang umum digunakan dalam pemrograman. 
                    Dimulai dengan Bubble Sort yang merupakan algoritma paling sederhana namun memiliki kompleksitas O(n²). 
                    Quick Sort menggunakan pendekatan divide and conquer dengan memilih pivot dan membagi array. 
                    Merge Sort menjamin kompleksitas O(n log n) pada semua kasus. Selection Sort dan Insertion Sort 
                    cocok untuk dataset kecil dengan karakteristik berbeda. Pemilihan algoritma tergantung pada 
                    ukuran data, kondisi awal data, dan kebutuhan stabilitas.
                  </p>
                </div>
              </GlassCard>

              {/* Key Highlights */}
              <GlassCard hover={false}>
                <h3 className="text-lg font-semibold mb-4">Poin Penting</h3>
                <ul className="space-y-3">
                  {summary.highlights.map((highlight, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-sm">{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </GlassCard>

              {/* Key Terms */}
              <GlassCard hover={false}>
                <h3 className="text-lg font-semibold mb-4">Istilah Penting</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {summary.keyTerms.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 border border-cyan-500/20"
                    >
                      <h4 className="font-semibold text-cyan-700 dark:text-cyan-400 mb-2">{item.term}</h4>
                      <p className="text-sm text-muted-foreground">{item.definition}</p>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </TabsContent>

          {/* Flashcards Tab */}
          <TabsContent value="flashcards">
            <FlashcardView flashcards={flashcards} />
          </TabsContent>

          {/* Quiz Tab */}
          <TabsContent value="quiz">
            <QuizView questions={quizQuestions} />
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}

function FlashcardView({ flashcards }: { flashcards: any[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = flashcards[currentIndex];

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  return (
    <div className="space-y-6">
      <GlassCard hover={false} className="max-w-3xl mx-auto">
        <div className="text-center mb-6">
          <p className="text-sm text-muted-foreground">
            Kartu {currentIndex + 1} dari {flashcards.length}
          </p>
        </div>

        <motion.div
          className="relative h-80 cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
          style={{ perspective: "1000px" }}
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6 }}
            style={{ transformStyle: "preserve-3d" }}
            className="w-full h-full"
          >
            {/* Front */}
            <div
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 p-8 flex items-center justify-center text-white"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div className="text-center">
                <p className="text-sm opacity-75 mb-4">PERTANYAAN</p>
                <h3 className="text-2xl font-semibold">{currentCard.front}</h3>
              </div>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-500 p-8 flex items-center justify-center text-white"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <div className="text-center">
                <p className="text-sm opacity-75 mb-4">JAWABAN</p>
                <h3 className="text-xl font-medium leading-relaxed">{currentCard.back}</h3>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex items-center justify-between mt-6">
          <AIButton variant="outline" onClick={prevCard} disabled={currentIndex === 0}>
            Sebelumnya
          </AIButton>
          <p className="text-sm text-muted-foreground">Klik kartu untuk membalik</p>
          <AIButton variant="outline" onClick={nextCard} disabled={currentIndex === flashcards.length - 1}>
            Selanjutnya
          </AIButton>
        </div>
      </GlassCard>
    </div>
  );
}

function QuizView({ questions }: { questions: any[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowAnswer(true);
    if (index === currentQuestion.correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    setShowAnswer(false);
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="space-y-6">
      <GlassCard hover={false} className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Soal {currentIndex + 1} dari {questions.length}
          </p>
          <div className="px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-950/30 text-sm font-medium">
            Skor: {score}/{questions.length}
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-6">{currentQuestion.question}</h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option: string, index: number) => (
            <motion.button
              key={index}
              whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
              onClick={() => selectedAnswer === null && handleAnswer(index)}
              disabled={selectedAnswer !== null}
              className={`w-full p-4 rounded-2xl text-left font-medium transition-all ${
                showAnswer
                  ? index === currentQuestion.correct
                    ? "bg-green-100 dark:bg-green-950/30 border-2 border-green-500 text-green-700 dark:text-green-400"
                    : selectedAnswer === index
                    ? "bg-red-100 dark:bg-red-950/30 border-2 border-red-500 text-red-700 dark:text-red-400"
                    : "bg-slate-100 dark:bg-slate-800 border border-transparent opacity-50"
                  : selectedAnswer === index
                  ? "bg-indigo-100 dark:bg-indigo-950/30 border-2 border-indigo-500"
                  : "bg-slate-100 dark:bg-slate-800 border border-transparent hover:border-indigo-500/30"
              }`}
            >
              <span className="mr-3 opacity-60">{String.fromCharCode(65 + index)}.</span>
              {option}
            </motion.button>
          ))}
        </div>

        {showAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-center justify-between"
          >
            <p className={`font-medium ${selectedAnswer === currentQuestion.correct ? "text-green-600" : "text-red-600"}`}>
              {selectedAnswer === currentQuestion.correct ? "✓ Benar!" : "✗ Salah"}
            </p>
            {currentIndex < questions.length - 1 ? (
              <AIButton variant="primary" onClick={nextQuestion}>
                Soal Berikutnya
              </AIButton>
            ) : (
              <AIButton variant="primary">
                Lihat Hasil
              </AIButton>
            )}
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
}