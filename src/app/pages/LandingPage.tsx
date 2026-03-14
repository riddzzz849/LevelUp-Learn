import { Link } from "react-router";
import { motion } from "motion/react";
import { Sparkles, Trophy, Target, Zap, Star, Award } from "lucide-react";
import { Button } from "../components/ui/button";
import { ThemeToggle } from "../components/ThemeToggle";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-fuchsia-100 to-cyan-100 dark:from-neutral-950 dark:via-violet-950/30 dark:to-fuchsia-950/30 relative overflow-hidden transition-colors duration-500">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-violet-500/20 via-fuchsia-500/20 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-cyan-500/20 via-blue-500/20 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            y: [0, -50, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      <ThemeToggle />

      <div className="max-w-6xl mx-auto px-4 py-20 relative z-10">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="inline-block mb-8 relative"
          >
            <motion.div
              className="w-24 h-24 bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-fuchsia-500/50"
              whileHover={{ rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } }}
            >
              <Sparkles className="w-12 h-12 text-white" />
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 rounded-3xl -z-10 blur-xl opacity-50"
            />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-7xl mb-6 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent font-bold tracking-tight"
          >
            LevelUp Learn
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl mb-4 max-w-2xl mx-auto bg-gradient-to-r from-neutral-800 to-neutral-600 dark:from-neutral-200 dark:to-neutral-400 bg-clip-text text-transparent font-semibold"
          >
            Turn learning into progress, not pressure.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-neutral-600 dark:text-neutral-400 mb-12 max-w-xl mx-auto text-lg"
          >
            Experience education like never before with gamified learning, challenges, and real-time progress tracking.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="/onboarding">
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button size="lg" className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 hover:from-violet-700 hover:via-fuchsia-700 hover:to-cyan-700 text-white px-10 py-7 text-lg shadow-xl shadow-fuchsia-500/30 border-0 transition-all duration-300">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Started
                </Button>
              </motion.div>
            </Link>
            <Link to="/app">
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button size="lg" variant="outline" className="px-10 py-7 text-lg border-2 border-fuchsia-300 dark:border-fuchsia-700 hover:bg-fuchsia-50 dark:hover:bg-fuchsia-950/20 transition-all duration-300">
                  Explore Demo
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Features */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-8 mt-20"
        >
          <FeatureCard
            icon={<Target className="w-8 h-8" />}
            title="Track Progress"
            description="See your learning journey visualized with XP, levels, and achievements."
            gradient="from-violet-500 to-purple-500"
            delay={0.1}
          />
          <FeatureCard
            icon={<Trophy className="w-8 h-8" />}
            title="Earn Rewards"
            description="Unlock badges, certificates, and exclusive content as you learn."
            gradient="from-fuchsia-500 to-pink-500"
            delay={0.2}
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Stay Motivated"
            description="Daily challenges and streaks keep you engaged and consistent."
            gradient="from-cyan-500 to-blue-500"
            delay={0.3}
          />
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-24 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          <StatCard number="10K+" label="Active Learners" icon={<Star className="w-6 h-6" />} />
          <StatCard number="500+" label="Courses" icon={<Award className="w-6 h-6" />} />
          <StatCard number="95%" label="Success Rate" icon={<Trophy className="w-6 h-6" />} />
        </motion.div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, gradient, delay }: { icon: React.ReactNode; title: string; description: string; gradient: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -8, transition: { duration: 0.3, type: "spring", stiffness: 400 } }}
      className="group relative"
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl -z-10`} />
      <div className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl p-8 rounded-3xl border border-neutral-200/50 dark:border-neutral-800/50 shadow-xl hover:shadow-2xl transition-all duration-300 h-full">
        <motion.div 
          className={`bg-gradient-to-br ${gradient} p-4 rounded-2xl inline-block mb-4 shadow-lg`}
          whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
        >
          <div className="text-white">{icon}</div>
        </motion.div>
        <h3 className="text-xl mb-3 text-neutral-900 dark:text-white font-semibold">{title}</h3>
        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

function StatCard({ number, label, icon }: { number: string; label: string; icon: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="text-center"
    >
      <div className="bg-white/70 dark:bg-neutral-900/70 backdrop-blur-xl p-6 rounded-2xl border border-neutral-200/50 dark:border-neutral-800/50 transition-all duration-300 hover:shadow-xl">
        <motion.div 
          className="text-fuchsia-600 dark:text-fuchsia-400 mb-2 flex justify-center"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
        >
          {icon}
        </motion.div>
        <div className="text-3xl mb-1 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent font-bold">{number}</div>
        <div className="text-sm text-neutral-600 dark:text-neutral-400">{label}</div>
      </div>
    </motion.div>
  );
}