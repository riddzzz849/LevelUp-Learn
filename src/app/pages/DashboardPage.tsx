import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Flame, Zap, Trophy, Target, TrendingUp, Award } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";

export function DashboardPage() {
  const [userName, setUserName] = useState("Learner");
  const [greeting, setGreeting] = useState("Good Evening");

  useEffect(() => {
    const userData = localStorage.getItem("userData");
    if (userData) {
      const data = JSON.parse(userData);
      setUserName(data.name || "Learner");
    }

    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  const stats = {
    level: 7,
    xp: 1240,
    xpToNext: 1500,
    streak: 5,
    completedChallenges: 12,
    dailyGoalProgress: 80,
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="mb-8"
        >
          <motion.h1
            className="text-4xl mb-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent font-bold"
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          >
            {greeting}, {userName}! 👋
          </motion.h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg">
            Ready to level up today?
          </p>
        </motion.div>

        {/* Streak Counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 30 }}
          whileHover={{ scale: 1.02, y: -5 }}
        >
          <Card className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white p-6 mb-6 border-0 shadow-2xl shadow-orange-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm"
                >
                  <Flame className="w-10 h-10" />
                </motion.div>
                <div>
                  <p className="text-sm opacity-90 mb-1">Learning Streak</p>
                  <motion.p
                    className="text-4xl font-bold"
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                  >
                    {stats.streak} Days 🔥
                  </motion.p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg opacity-90 mb-1">Keep it going!</p>
                <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  <p className="text-sm font-medium">+10 XP per day</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 30 }}
            whileHover={{ scale: 1.05, rotate: 1, transition: { duration: 0.2 } }}
          >
            <StatsCard
              icon={<Trophy className="w-6 h-6" />}
              label="Current Level"
              value={`Level ${stats.level}`}
              gradient="from-yellow-400 to-orange-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 30 }}
            whileHover={{ scale: 1.05, rotate: -1, transition: { duration: 0.2 } }}
          >
            <StatsCard
              icon={<Zap className="w-6 h-6" />}
              label="XP Points"
              value={`${stats.xp} / ${stats.xpToNext}`}
              gradient="from-violet-400 to-cyan-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
            whileHover={{ scale: 1.05, rotate: -1, transition: { duration: 0.2 } }}
          >
            <StatsCard
              icon={<Target className="w-6 h-6" />}
              label="Challenges"
              value={`${stats.completedChallenges} Completed`}
              gradient="from-green-400 to-emerald-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
            whileHover={{ scale: 1.05, rotate: 1, transition: { duration: 0.2 } }}
          >
            <StatsCard
              icon={<Award className="w-6 h-6" />}
              label="Daily Goal"
              value={`${stats.dailyGoalProgress}%`}
              gradient="from-fuchsia-400 to-pink-500"
            />
          </motion.div>
        </div>

        {/* XP Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 300, damping: 30 }}
        >
          <Card className="p-6 mb-6 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent font-semibold">Level Progress</h3>
              <motion.span
                className="text-sm text-neutral-600 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-full"
                whileHover={{ scale: 1.05 }}
              >
                {stats.xpToNext - stats.xp} XP to Level {stats.level + 1}
              </motion.span>
            </div>
            <div className="relative h-4 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(stats.xp / stats.xpToNext) * 100}%` }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="absolute inset-0 h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 rounded-full"
              />
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 30 }}
          className="space-y-3 mb-6"
        >
          <h3 className="text-xl text-neutral-900 dark:text-white mb-4 font-semibold">Quick Actions</h3>

          <Link to="/app/learn">
            <motion.div
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Card className="p-5 cursor-pointer bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 text-white border-0 hover:from-violet-700 hover:via-fuchsia-700 hover:to-cyan-700 transition-all shadow-xl shadow-fuchsia-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <span className="text-lg font-medium">Continue Learning</span>
                  </div>
                  <motion.span
                    className="text-2xl"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                  >
                    →
                  </motion.span>
                </div>
              </Card>
            </motion.div>
          </Link>

          <Link to="/app/challenges">
            <motion.div
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Card className="p-5 cursor-pointer hover:shadow-xl transition-all duration-300 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-orange-500 to-red-500 p-3 rounded-xl shadow-lg">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-neutral-900 dark:text-white text-lg font-medium">Start Challenge</span>
                  </div>
                  <span className="text-neutral-400 text-2xl">→</span>
                </div>
              </Card>
            </motion.div>
          </Link>

          <Link to="/app/progress">
            <motion.div
              whileHover={{ scale: 1.02, x: 5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Card className="p-5 cursor-pointer hover:shadow-xl transition-all duration-300 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl shadow-lg">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-neutral-900 dark:text-white text-lg font-medium">Track Progress</span>
                  </div>
                  <span className="text-neutral-400 text-2xl">→</span>
                </div>
              </Card>
            </motion.div>
          </Link>
        </motion.div>

        {/* Motivation Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          <Card className="p-6 bg-gradient-to-br from-violet-100 to-fuchsia-100 dark:from-violet-950/30 dark:to-fuchsia-950/30 border-violet-200 dark:border-violet-800/50 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center gap-3">
              <motion.div
                className="text-3xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                💡
              </motion.div>
              <p className="text-sm text-violet-900 dark:text-violet-100 italic flex-1">
                "The journey of a thousand miles begins with a single step." — Lao Tzu
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function StatsCard({ icon, label, value, gradient }: { icon: React.ReactNode; label: string; value: string; gradient: string }) {
  return (
    <Card className="p-5 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
      />
      <motion.div
        className={`bg-gradient-to-br ${gradient} p-3 rounded-xl inline-block mb-3 shadow-lg`}
        whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
      >
        <div className="text-white">{icon}</div>
      </motion.div>
      <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-1">{label}</p>
      <motion.p
        className="text-xl text-neutral-900 dark:text-white font-semibold"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {value}
      </motion.p>
    </Card>
  );
}