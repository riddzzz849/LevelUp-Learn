import { motion } from "motion/react";
import { TrendingUp, BookOpen, Target, Award } from "lucide-react";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";

const weeklyStats = [
  { day: "Mon", hours: 1.5, xp: 120 },
  { day: "Tue", hours: 2, xp: 180 },
  { day: "Wed", hours: 2.5, xp: 220 },
  { day: "Thu", hours: 1, xp: 90 },
  { day: "Fri", hours: 3, xp: 280 },
  { day: "Sat", hours: 0.5, xp: 50 },
  { day: "Sun", hours: 2, xp: 160 },
];

const skillProgress = [
  { name: "Python", progress: 70, color: "bg-blue-600" },
  { name: "Data Science", progress: 40, color: "bg-green-600" },
  { name: "UI/UX Design", progress: 25, color: "bg-purple-600" },
  { name: "Cybersecurity", progress: 15, color: "bg-red-600" },
];

const achievements = [
  { name: "7 Day Streak", earned: true, icon: "🔥" },
  { name: "First Lesson", earned: true, icon: "📚" },
  { name: "Quiz Master", earned: true, icon: "🎯" },
  { name: "100 XP", earned: true, icon: "⚡" },
  { name: "Challenge Winner", earned: false, icon: "🏆" },
  { name: "Speed Learner", earned: false, icon: "⚡" },
];

export function ProgressPage() {
  const maxHours = Math.max(...weeklyStats.map(s => s.hours));
  const totalHours = weeklyStats.reduce((sum, s) => sum + s.hours, 0);
  const totalXP = weeklyStats.reduce((sum, s) => sum + s.xp, 0);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl mb-2 text-neutral-900 dark:text-white">Progress Tracking 📊</h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            See how far you've come
          </p>
        </motion.div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-4">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400 mb-2" />
              <p className="text-2xl text-neutral-900 dark:text-white">{totalHours}h</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">This Week</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="p-4">
              <Award className="w-6 h-6 text-purple-600 dark:text-purple-400 mb-2" />
              <p className="text-2xl text-neutral-900 dark:text-white">{totalXP}</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">XP Earned</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-4">
              <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400 mb-2" />
              <p className="text-2xl text-neutral-900 dark:text-white">12</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">Lessons Done</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card className="p-4">
              <Target className="w-6 h-6 text-orange-600 dark:text-orange-400 mb-2" />
              <p className="text-2xl text-neutral-900 dark:text-white">8</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">Challenges</p>
            </Card>
          </motion.div>
        </div>

        {/* Learning Hours Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <Card className="p-6">
            <h3 className="text-lg mb-4 text-neutral-900 dark:text-white">Weekly Learning Hours</h3>
            <div className="flex items-end justify-between gap-2 h-48">
              {weeklyStats.map((stat, index) => (
                <motion.div
                  key={stat.day}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                  className="flex-1 flex flex-col items-center gap-2"
                >
                  <div className="text-xs text-neutral-600 dark:text-neutral-400">
                    {stat.hours}h
                  </div>
                  <div
                    className="w-full bg-blue-600 dark:bg-blue-500 rounded-t-lg transition-all hover:bg-blue-700"
                    style={{ height: `${(stat.hours / maxHours) * 100}%` }}
                  />
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {stat.day}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* XP Progress Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="p-6">
            <h3 className="text-lg mb-4 text-neutral-900 dark:text-white">Daily XP Earned</h3>
            <div className="space-y-3">
              {weeklyStats.map((stat, index) => (
                <motion.div
                  key={stat.day}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-sm w-10 text-neutral-600 dark:text-neutral-400">
                    {stat.day}
                  </span>
                  <div className="flex-1 bg-neutral-200 dark:bg-neutral-800 rounded-full h-6 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(stat.xp / 300) * 100}%` }}
                      transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-end pr-2"
                    >
                      <span className="text-xs text-white">{stat.xp}</span>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Skill Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-8"
        >
          <Card className="p-6">
            <h3 className="text-lg mb-4 text-neutral-900 dark:text-white">Skill Progress</h3>
            <div className="space-y-4">
              {skillProgress.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-900 dark:text-white">
                      {skill.name}
                    </span>
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {skill.progress}%
                    </span>
                  </div>
                  <Progress value={skill.progress} className="h-2" />
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Card className="p-6">
            <h3 className="text-lg mb-4 text-neutral-900 dark:text-white">Achievements</h3>
            <div className="grid grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.05 }}
                  className={`p-4 rounded-lg border text-center ${
                    achievement.earned
                      ? "border-yellow-400 dark:border-yellow-600 bg-yellow-50 dark:bg-yellow-950/20"
                      : "border-neutral-200 dark:border-neutral-700 opacity-50"
                  }`}
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <p className="text-xs text-neutral-900 dark:text-white">
                    {achievement.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
