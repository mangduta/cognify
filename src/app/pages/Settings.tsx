import { User, Package, HardDrive, Download, Moon, Sun, Bell, Shield, Edit2, GraduationCap, MapPin, Calendar, Hash, Mail, Building2 } from "lucide-react";
import { motion } from "motion/react";
import { AIButton } from "../components/AIButton";
import { GlassCard } from "../components/GlassCard";
import { Switch } from "../components/ui/switch";
import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [profileData, setProfileData] = useState({
    nama: "Andi Wijaya",
    nim: "2106123456",
    email: "andi.wijaya@ui.ac.id",
    universitas: "Universitas Indonesia",
    fakultas: "Fakultas Ilmu Komputer",
    prodi: "Sistem Informasi",
    angkatan: "2021",
    semester: "Semester 6",
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleSaveProfile = () => {
    // Logic to save profile
    setIsEditingProfile(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-4 md:mb-6"
      >
        <h1 className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2">Pengaturan</h1>
        <p className="text-sm text-muted-foreground">
          Kelola akun dan preferensi aplikasi
        </p>
      </motion.div>

      <div className="space-y-3 md:space-y-4 lg:space-y-6">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <User className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h2 className="text-lg md:text-xl font-semibold">Profil Pengguna</h2>
              </div>
              {!isEditingProfile && (
                <AIButton variant="outline" size="sm" onClick={() => setIsEditingProfile(true)}>
                  <Edit2 className="w-4 h-4 flex-shrink-0" />
                  <span>Ubah Profil</span>
                </AIButton>
              )}
            </div>

            <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
              {/* Profile Photo */}
              <div className="relative group mx-auto md:mx-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1634224164883-35a211ace14b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYXZhdGFyJTIwaWxsdXN0cmF0aW9uJTIwYW5pbWF0ZWR8ZW58MXx8fHwxNzcxODE2NTEyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Profile Avatar"
                  className="w-24 h-24 md:w-32 md:h-32 rounded-3xl object-cover shadow-xl border-4 border-white dark:border-slate-800"
                />
                {isEditingProfile && (
                  <button className="absolute inset-0 rounded-3xl bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="text-white text-center">
                      <Edit2 className="w-5 h-5 md:w-6 md:h-6 mx-auto mb-1" />
                      <span className="text-xs">Ubah Foto</span>
                    </div>
                  </button>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1 w-full">
                {!isEditingProfile ? (
                  // View Mode
                  <div className="space-y-3 md:space-y-4">
                    {/* Name and NIM */}
                    <div className="text-center md:text-left">
                      <h3 className="text-xl md:text-2xl font-bold mb-1">{profileData.nama}</h3>
                      <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                        <Hash className="w-4 h-4 flex-shrink-0" />
                        <span>{profileData.nim}</span>
                      </div>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 pt-2 md:pt-4">
                      <div className="flex items-start gap-3">
                        <Mail className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                          <p className="font-medium text-sm truncate">{profileData.email}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Building2 className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground mb-0.5">Universitas</p>
                          <p className="font-medium text-sm truncate">{profileData.universitas}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground mb-0.5">Fakultas</p>
                          <p className="font-medium text-sm truncate">{profileData.fakultas}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground mb-0.5">Program Studi</p>
                          <p className="font-medium text-sm truncate">{profileData.prodi}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Calendar className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground mb-0.5">Angkatan</p>
                          <p className="font-medium text-sm">{profileData.angkatan}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 md:w-5 md:h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground mb-0.5">Semester</p>
                          <p className="font-medium text-sm">{profileData.semester}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Edit Mode
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          Nama Lengkap <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue={profileData.nama}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          NIM <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue={profileData.nim}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          defaultValue={profileData.email}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          Universitas <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue={profileData.universitas}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          Fakultas <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue={profileData.fakultas}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          Program Studi <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue={profileData.prodi}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          Angkatan <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue={profileData.angkatan}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-sm text-muted-foreground block mb-1.5">
                          Semester <span className="text-red-500">*</span>
                        </label>
                        <select
                          defaultValue={profileData.semester}
                          className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-indigo-500/20 focus:border-indigo-500 focus:outline-none"
                        >
                          <option value="Semester 1">Semester 1</option>
                          <option value="Semester 2">Semester 2</option>
                          <option value="Semester 3">Semester 3</option>
                          <option value="Semester 4">Semester 4</option>
                          <option value="Semester 5">Semester 5</option>
                          <option value="Semester 6">Semester 6</option>
                          <option value="Semester 7">Semester 7</option>
                          <option value="Semester 8">Semester 8</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <AIButton variant="primary" onClick={handleSaveProfile}>
                        Simpan Perubahan
                      </AIButton>
                      <AIButton variant="outline" onClick={() => setIsEditingProfile(false)}>
                        Batal
                      </AIButton>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Subscription Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold">Status Paket</h2>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white mb-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm opacity-75 mb-1">Paket Saat Ini</p>
                  <h3 className="text-2xl font-bold">Gratis</h3>
                </div>
                <Shield className="w-12 h-12 opacity-50" />
              </div>
              <div className="space-y-2 text-sm opacity-90">
                <p>✓ 500 MB penyimpanan</p>
                <p>✓ 10 rekaman per bulan</p>
                <p>✓ Fitur AI dasar</p>
              </div>
            </div>

            <AIButton variant="secondary" className="w-full" glow>
              Upgrade ke Premium
            </AIButton>
          </GlassCard>
        </motion.div>

        {/* Storage Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <HardDrive className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold">Penyimpanan</h2>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Digunakan</span>
                <span className="text-sm font-semibold">247 MB / 500 MB</span>
              </div>
              <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                  style={{ width: "49.4%" }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30">
                <p className="text-sm text-muted-foreground mb-1">Rekaman Audio</p>
                <p className="text-lg font-bold">189 MB</p>
              </div>
              <div className="p-4 rounded-2xl bg-cyan-50 dark:bg-cyan-950/30">
                <p className="text-sm text-muted-foreground mb-1">Data Lainnya</p>
                <p className="text-lg font-bold">58 MB</p>
              </div>
            </div>

            <AIButton variant="outline" className="w-full">
              <Download className="w-4 h-4" />
              Export Semua Data
            </AIButton>
          </GlassCard>
        </motion.div>

        {/* Preferences Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-semibold">Preferensi</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {darkMode ? <Moon className="w-5 h-5 text-muted-foreground" /> : <Sun className="w-5 h-5 text-muted-foreground" />}
                  <div>
                    <h4 className="font-medium">Mode Gelap</h4>
                    <p className="text-sm text-muted-foreground">Aktifkan tema gelap</p>
                  </div>
                </div>
                <Switch checked={darkMode} onCheckedChange={toggleDarkMode} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium">Notifikasi</h4>
                    <p className="text-sm text-muted-foreground">Terima notifikasi penting</p>
                  </div>
                </div>
                <Switch checked={notifications} onCheckedChange={setNotifications} />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <HardDrive className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium">Auto Backup</h4>
                    <p className="text-sm text-muted-foreground">Backup otomatis setiap hari</p>
                  </div>
                </div>
                <Switch checked={autoBackup} onCheckedChange={setAutoBackup} />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}