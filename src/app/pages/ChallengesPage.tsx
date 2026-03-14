import { motion } from "motion/react";
import { Target, Clock, Trophy, Flame } from "lucide-react";
import { Card } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

const dailyChallenges = [
  {
    id: 1,
    title: "Solve 3 Python Problems",
    description: "Complete three coding exercises",
    progress: 2,
    total: 3,
    reward: 50,
    timeLeft: "8 hours",
  },
  {
    id: 2,
    title: "Learn for 30 Minutes",
    description: "Spend 30 minutes on any lesson",
    progress: 15,
    total: 30,
    reward: 30,
    timeLeft: "8 hours",
  },
];

const weeklyChallenges = [
  {
    id: 1,
    title: "Complete 5 Lessons",
    description: "Finish any 5 lessons this week",
    progress: 3,
    total: 5,
    reward: 200,
    badge: "Consistency Champion",
    timeLeft: "3 days",
  },
  {
    id: 2,
    title: "Build a Mini Project",
    description: "Create a simple calculator app",
    progress: 2,
    total: 5,
    reward: 300,
    badge: "Project Builder",
    timeLeft: "3 days",
  },
];

const specialChallenges = [
  {
    id: 1,
    title: "Weekend Hackathon",
    description: "Build a complete web application",
    difficulty: "Advanced",
    reward: 500,
    badge: "Hackathon Hero",
    participants: 234,
  },
  {
    id: 2,
    title: "Speed Quiz Master",
    description: "Answer 20 questions in 5 minutes",
    difficulty: "Medium",
    reward: 150,
    badge: "Quick Thinker",
    participants: 456,
  },
];

export function ChallengesPage() {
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
          <h1 className="text-4xl mb-2 font-bold bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent">
            Challenges 🎯
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg">
            Complete challenges to earn XP and unlock rewards
          </p>
        </motion.div>

        {/* Daily Challenges */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 30 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            <h2 className="text-2xl text-neutral-900 dark:text-white font-semibold">Daily Challenges</h2>
          </div>

          <div className="space-y-4">
            {dailyChallenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 300, damping: 30 }}
                whileHover={{ scale: 1.02, x: 5 }}
              >
                <Card className="p-5 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg mb-1 text-neutral-900 dark:text-white font-semibold">
                        {challenge.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {challenge.description}
                      </p>
                    </div>
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
                      +{challenge.reward} XP
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-600 dark:text-neutral-400">
                        Progress: {challenge.progress}/{challenge.total}
                      </span>
                      <div className="flex items-center gap-1 text-orange-600 dark:text-orange-400">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">{challenge.timeLeft}</span>
                      </div>
                    </div>
                    <div className="relative h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                        transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                        className="absolute inset-0 h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                      />
                    </div>
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-4">
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 shadow-lg">
                      Continue Challenge →
                    </Button>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Weekly Challenges */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-6 h-6 text-fuchsia-600 dark:text-fuchsia-400" />
            <h2 className="text-2xl text-neutral-900 dark:text-white font-semibold">Weekly Challenges</h2>
          </div>

          <div className="space-y-4">
            {weeklyChallenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 300, damping: 30 }}
                whileHover={{ scale: 1.02, x: 5 }}
              >
                <Card className="p-5 bg-gradient-to-br from-fuchsia-50 to-violet-50 dark:from-fuchsia-950/20 dark:to-violet-950/20 border-fuchsia-200 dark:border-fuchsia-800/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg text-neutral-900 dark:text-white font-semibold">
                          {challenge.title}
                        </h3>
                        <span className="text-lg">🏆</span>
                      </div>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                        {challenge.description}
                      </p>
                      <Badge className="bg-gradient-to-r from-fuchsia-500 to-violet-500 text-white border-0">
                        {challenge.badge}
                      </Badge>
                    </div>
                    <Badge className="bg-gradient-to-r from-violet-500 to-cyan-500 text-white border-0">
                      +{challenge.reward} XP
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-600 dark:text-neutral-400">
                        Progress: {challenge.progress}/{challenge.total}
                      </span>
                      <div className="flex items-center gap-1 text-fuchsia-600 dark:text-fuchsia-400">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">{challenge.timeLeft}</span>
                      </div>
                    </div>
                    <div className="relative h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                        transition={{ duration: 1, delay: 0.6 + index * 0.1 }}
                        className="absolute inset-0 h-full bg-gradient-to-r from-fuchsia-500 to-violet-500 rounded-full"
                      />
                    </div>
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-4">
                    <Button className="w-full bg-gradient-to-r from-fuchsia-500 to-violet-500 hover:from-fuchsia-600 hover:to-violet-600 text-white border-0 shadow-lg">
                      Continue Challenge →
                    </Button>
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Challenge Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 300, damping: 30 }}
          className="mt-8 grid grid-cols-2 gap-4"
        >
          <Card className="p-4 text-center bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg hover:shadow-xl transition-all duration-300">
            <Target className="w-6 h-6 text-green-600 dark:text-green-400 mx-auto mb-2" />
            <p className="text-2xl text-neutral-900 dark:text-white mb-1 font-bold">12</p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">Completed</p>
          </Card>
          <Card className="p-4 text-center bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-lg hover:shadow-xl transition-all duration-300">
            <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mx-auto mb-2" />
            <p className="text-2xl text-neutral-900 dark:text-white mb-1 font-bold">850</p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">XP Earned</p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}