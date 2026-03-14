import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { User, Award, BookOpen, Target, Settings, Trophy, Flame, LogOut } from "lucide-react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import { useNavigate } from "react-router";

const badges = [
  { name: "7 Day Streak", icon: "🔥", earned: true, date: "Mar 5, 2026" },
  { name: "Coding Beginner", icon: "💻", earned: true, date: "Feb 28, 2026" },
  { name: "Quiz Master", icon: "🎯", earned: true, date: "Mar 1, 2026" },
  { name: "Consistency Champion", icon: "⭐", earned: true, date: "Mar 8, 2026" },
  { name: "100 XP Milestone", icon: "⚡", earned: true, date: "Mar 2, 2026" },
  { name: "Challenge Winner", icon: "🏆", earned: false, date: null },
  { name: "Speed Learner", icon: "🚀", earned: false, date: null },
  { name: "Team Player", icon: "👥", earned: false, date: null },
];

const completedCourses = [
  { name: "Python Basics - Variables", date: "Mar 1, 2026", xp: 50 },
  { name: "Python Basics - Conditions", date: "Mar 3, 2026", xp: 50 },
  { name: "Python Basics - Loops", date: "Mar 5, 2026", xp: 50 },
];

export function ProfilePage() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Learner");
  const [userField, setUserField] = useState("Programming");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("userData");
    if (userData) {
      const data = JSON.parse(userData);
      setUserName(data.name || "Learner");
      setUserField(data.field || "Programming");
    }

    // Check current theme
    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);
  }, []);

  const handleThemeToggle = (checked: boolean) => {
    setDarkMode(checked);
    localStorage.setItem("theme", checked ? "dark" : "light");
    document.documentElement.classList.toggle("dark", checked);
  };

  const handleLogout = () => {
    // Clear user data
    localStorage.removeItem("userData");
    // Redirect to landing page
    navigate("/");
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <Card className="p-6 mb-6 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 text-white border-0 shadow-2xl">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
                <AvatarFallback className="bg-white text-fuchsia-600 text-2xl font-bold">
                  {userName.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h1 className="text-2xl mb-1 font-bold">{userName}</h1>
                <p className="text-violet-100 mb-2">{userField}</p>
                <div className="flex gap-2">
                  <Badge className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border-0">Level 7</Badge>
                  <Badge className="bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center gap-1 border-0">
                    <Flame className="w-3 h-3" />5 Day Streak
                  </Badge>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 30 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Card className="p-4 text-center bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mx-auto mb-2" />
              <p className="text-2xl text-neutral-900 dark:text-white font-bold">1240</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">Total XP</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 30 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Card className="p-4 text-center bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <BookOpen className="w-6 h-6 text-violet-600 dark:text-violet-400 mx-auto mb-2" />
              <p className="text-2xl text-neutral-900 dark:text-white font-bold">12</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">Lessons</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 30 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <Card className="p-4 text-center bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <Target className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
              <p className="text-2xl text-neutral-900 dark:text-white font-bold">8</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">Challenges</p>
            </Card>
          </motion.div>
        </div>

        {/* Badges Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-fuchsia-600 dark:text-fuchsia-400" />
            <h2 className="text-xl text-neutral-900 dark:text-white font-semibold">Badges</h2>
          </div>
          <Card className="p-5 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg">
            <div className="grid grid-cols-4 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  whileHover={badge.earned ? { scale: 1.1, rotate: 5 } : {}}
                  className={`text-center p-3 rounded-lg border transition-all duration-300 ${
                    badge.earned
                      ? "border-yellow-400 dark:border-yellow-600 bg-yellow-50 dark:bg-yellow-950/20 shadow-md"
                      : "border-neutral-200 dark:border-neutral-700 opacity-40"
                  }`}
                >
                  <div className="text-3xl mb-2">{badge.icon}</div>
                  <p className="text-xs text-neutral-900 dark:text-white mb-1 font-medium">
                    {badge.name}
                  </p>
                  {badge.earned && badge.date && (
                    <p className="text-[10px] text-neutral-600 dark:text-neutral-400">
                      {badge.date}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.section>

        {/* Completed Courses */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 30 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-green-600 dark:text-green-400" />
            <h2 className="text-xl text-neutral-900 dark:text-white font-semibold">Completed Lessons</h2>
          </div>
          <Card className="p-5 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg">
            <div className="space-y-3">
              {completedCourses.map((course, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05, type: "spring", stiffness: 300, damping: 30 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg transition-all duration-200"
                >
                  <div>
                    <p className="text-sm text-neutral-900 dark:text-white font-medium">{course.name}</p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">{course.date}</p>
                  </div>
                  <Badge variant="secondary">+{course.xp} XP</Badge>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.section>

        {/* Settings */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 300, damping: 30 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h2 className="text-xl text-neutral-900 dark:text-white font-semibold">Settings</h2>
          </div>
          <Card className="p-5 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="notifications" className="font-semibold">Push Notifications</Label>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Get reminders for daily challenges
                  </p>
                </div>
                <Switch id="notifications" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="darkMode" className="font-semibold">Dark Mode</Label>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Toggle dark theme
                  </p>
                </div>
                <Switch
                  id="darkMode"
                  checked={darkMode}
                  onCheckedChange={handleThemeToggle}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="emails" className="font-semibold">Email Updates</Label>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Weekly progress reports
                  </p>
                </div>
                <Switch id="emails" />
              </div>
            </div>
          </Card>
        </motion.section>

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 300, damping: 30 }}
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full h-12 border-2 border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-300"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}