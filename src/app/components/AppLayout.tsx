import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { 
  LayoutDashboard, 
  BookOpen, 
  CreditCard, 
  FileText, 
  Brain, 
  Settings as SettingsIcon,
  Upload,
  Search,
  User,
  ChevronDown,
  ChevronRight,
  Plus,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  LogOut
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);
  const [isCoursesExpanded, setIsCoursesExpanded] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem("cognify_user") || "{}");

  const courses = [
    { id: "1", name: "Algoritma & Pemrograman", color: "from-blue-500 to-cyan-500" },
    { id: "2", name: "Struktur Data", color: "from-purple-500 to-pink-500" },
    { id: "3", name: "Basis Data", color: "from-green-500 to-emerald-500" },
    { id: "4", name: "Kecerdasan Buatan", color: "from-orange-500 to-red-500" },
  ];

  const navItems = [
    { path: "/app", label: "Dashboard", icon: LayoutDashboard },
    { path: "/app/flashcards", label: "Flashcard", icon: CreditCard },
    { path: "/app/exam", label: "Mode Ujian", icon: FileText },
    { path: "/app/knowledge-hub", label: "Knowledge Hub", icon: Brain },
    { path: "/app/settings", label: "Pengaturan", icon: SettingsIcon },
  ];

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const logout = () => {
    localStorage.removeItem("cognify_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20 dark:from-slate-950 dark:via-indigo-950/50 dark:to-purple-950/30">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-indigo-500/10 dark:border-indigo-500/20 shadow-lg">
        <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link to="/app" className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Brain className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Cognify
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">AI Academic Copilot</p>
            </div>
          </Link>

          {/* Desktop Search & Actions */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Cari catatan..."
                className="pl-10 pr-4 py-2.5 w-48 xl:w-64 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500/30 focus:outline-none transition-colors text-sm"
              />
            </div>

            <Link to="/app/upload">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-lg shadow-indigo-500/30 flex items-center gap-2 text-sm"
              >
                <Upload className="w-4 h-4" />
                <span className="hidden xl:inline">Unggah</span>
              </motion.button>
            </Link>

            <button className="relative p-2.5 rounded-2xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-cyan-500 rounded-full"></span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-2xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="p-2 rounded-2xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
            >
              <User className="w-6 h-6" />
            </button>

            {/* User Menu */}
            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-4 top-12 bg-white dark:bg-slate-900 border border-indigo-500/10 shadow-lg shadow-indigo-500/30 rounded-2xl z-50"
                >
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400">Halo, {userData.name}</h3>
                    <p className="text-xs text-muted-foreground">Email: {userData.email}</p>
                  </div>
                  <div className="border-t border-indigo-500/10"></div>
                  <div className="p-4">
                    <button
                      onClick={logout}
                      className="w-full px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-lg shadow-indigo-500/30 flex items-center gap-2 text-sm"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <Link to="/app/upload">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
              >
                <Upload className="w-5 h-5" />
              </motion.button>
            </Link>

            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-2xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex relative">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-72 min-h-screen border-r border-indigo-500/10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl p-6">
          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || 
                (item.path !== "/app" && location.pathname.startsWith(item.path));
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all text-sm ${
                    isActive
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
                      : "text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mata Kuliah Section */}
          <div className="mt-6">
            <button
              onClick={() => setIsCoursesExpanded(!isCoursesExpanded)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors font-medium text-sm"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 flex-shrink-0" />
                <span>Mata Kuliah Saya</span>
              </div>
              <motion.div
                animate={{ rotate: isCoursesExpanded ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-4 h-4" />
              </motion.div>
            </button>

            {/* Course List */}
            <motion.div
              initial={false}
              animate={{
                height: isCoursesExpanded ? "auto" : 0,
                opacity: isCoursesExpanded ? 1 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-2 space-y-1 pl-4">
                {courses.map((course) => {
                  const isCourseActive = location.pathname === `/app/course/${course.id}`;
                  return (
                    <Link
                      key={course.id}
                      to={`/app/course/${course.id}`}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm ${
                        isCourseActive
                          ? "bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-medium"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${course.color} flex-shrink-0`} />
                      <span className="truncate">{course.name}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Quick Add Course */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="mt-6 w-full px-4 py-3 rounded-2xl border-2 border-dashed border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 font-medium flex items-center justify-center gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors text-sm"
          >
            <Plus className="w-5 h-5 flex-shrink-0" />
            <span>Tambah Mata Kuliah</span>
          </motion.button>
        </aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="lg:hidden fixed inset-0 bg-black/50 z-40"
              />

              {/* Sidebar */}
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", damping: 25 }}
                className="lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-900 backdrop-blur-xl p-6 z-50 overflow-y-auto border-r border-indigo-500/10"
              >
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg">Cognify</h2>
                      <p className="text-xs text-muted-foreground">Menu</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-2">
                  {navItems.map((item) => {
                    const isActive = location.pathname === item.path || 
                      (item.path !== "/app" && location.pathname.startsWith(item.path));
                    const Icon = item.icon;
                    
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all text-sm ${
                          isActive
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
                            : "text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                        }`}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>

                {/* Mata Kuliah Section */}
                <div className="mt-6">
                  <button
                    onClick={() => setIsCoursesExpanded(!isCoursesExpanded)}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors font-medium text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 flex-shrink-0" />
                      <span>Mata Kuliah Saya</span>
                    </div>
                    <motion.div
                      animate={{ rotate: isCoursesExpanded ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  </button>

                  {/* Course List */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: isCoursesExpanded ? "auto" : 0,
                      opacity: isCoursesExpanded ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 space-y-1 pl-4">
                      {courses.map((course) => {
                        const isCourseActive = location.pathname === `/app/course/${course.id}`;
                        return (
                          <Link
                            key={course.id}
                            to={`/app/course/${course.id}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm ${
                              isCourseActive
                                ? "bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-medium"
                                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                            }`}
                          >
                            <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${course.color} flex-shrink-0`} />
                            <span className="truncate">{course.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                </div>

                {/* Quick Add Course */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="mt-6 w-full px-4 py-3 rounded-2xl border-2 border-dashed border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 font-medium flex items-center justify-center gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors text-sm"
                >
                  <Plus className="w-5 h-5 flex-shrink-0" />
                  <span>Tambah Mata Kuliah</span>
                </motion.button>

                {/* User Info & Logout */}
                <div className="mt-6 pt-6 border-t border-indigo-500/10">
                  <div className="px-4 py-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-2xl mb-3">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{userData.name}</p>
                    <p className="text-xs text-muted-foreground">{userData.email}</p>
                    <p className="text-xs text-muted-foreground">NIM: {userData.nim}</p>
                  </div>
                  <button
                    onClick={logout}
                    className="w-full px-4 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 text-white font-medium shadow-lg shadow-red-500/30 flex items-center justify-center gap-2 text-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Keluar</span>
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 p-3 md:p-4 lg:p-6 xl:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}