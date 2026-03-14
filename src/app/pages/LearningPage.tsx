import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Lock, CheckCircle, Circle } from "lucide-react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const subjects = [
  {
    id: "python",
    name: "Python Basics",
    description: "Master the fundamentals of Python programming",
    image: "https://images.unsplash.com/photo-1667372531881-6f975b1c86db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxweXRob24lMjBwcm9ncmFtbWluZyUyMGNvZGV8ZW58MXx8fHwxNzczMjQyNjkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      { id: 1, name: "Variables", status: "completed", xp: 50 },
      { id: 2, name: "Conditions", status: "completed", xp: 50 },
      { id: 3, name: "Loops", status: "current", xp: 50 },
      { id: 4, name: "Functions", status: "locked", xp: 50 },
      { id: 5, name: "Lists", status: "locked", xp: 50 },
    ],
  },
  {
    id: "data-science",
    name: "Data Science",
    description: "Learn data analysis and visualization",
    image: "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzMyNDI2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      { id: 1, name: "Introduction to Data", status: "locked", xp: 75 },
      { id: 2, name: "Pandas Basics", status: "locked", xp: 75 },
      { id: 3, name: "Data Visualization", status: "locked", xp: 75 },
    ],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    description: "Understand security fundamentals",
    image: "https://images.unsplash.com/photo-1698086032723-77b19d2ce2f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwaGFja2VyfGVufDF8fHx8MTc3MzE0Mzc4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      { id: 1, name: "Security Basics", status: "locked", xp: 100 },
      { id: 2, name: "Network Security", status: "locked", xp: 100 },
    ],
  },
  {
    id: "ui-ux",
    name: "UI/UX Design",
    description: "Create beautiful user experiences",
    image: "https://images.unsplash.com/photo-1772272935464-2e90d8218987?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc3MzE1MDY0NXww&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      { id: 1, name: "Design Principles", status: "locked", xp: 60 },
      { id: 2, name: "Color Theory", status: "locked", xp: 60 },
    ],
  },
];

export function LearningPage() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const currentSubject = subjects.find((s) => s.id === selectedSubject);

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="mb-8"
        >
          <h1 className="text-4xl mb-2 text-neutral-900 dark:text-white font-bold bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent">Learning Modules 📚</h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-lg">
            Choose a subject and start your journey
          </p>
        </motion.div>

        {/* Subject Selection */}
        {!selectedSubject && (
          <div className="grid md:grid-cols-2 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 300, damping: 30 }}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className="overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50"
                  onClick={() => setSelectedSubject(subject.id)}
                >
                  <div className="relative h-40 overflow-hidden">
                    <ImageWithFallback
                      src={subject.image}
                      alt={subject.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="absolute bottom-4 left-4 text-white text-xl font-bold">{subject.name}</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                      {subject.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300">{subject.lessons.length} Lessons</Badge>
                      <span className="text-sm text-fuchsia-600 dark:text-fuchsia-400 font-medium">Start →</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Lesson Map */}
        {selectedSubject && currentSubject && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <motion.button
              onClick={() => setSelectedSubject(null)}
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="text-fuchsia-600 dark:text-fuchsia-400 mb-6 hover:underline font-medium"
            >
              ← Back to Subjects
            </motion.button>

            <Card className="p-6 mb-6 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 shadow-xl">
              <h2 className="text-2xl mb-2 text-neutral-900 dark:text-white font-bold">{currentSubject.name}</h2>
              <p className="text-neutral-600 dark:text-neutral-400">{currentSubject.description}</p>
            </Card>

            <div className="space-y-4">
              {currentSubject.lessons.map((lesson, index) => (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 300, damping: 30 }}
                >
                  <LessonCard
                    lesson={lesson}
                    subjectId={currentSubject.id}
                    index={index}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function LessonCard({
  lesson,
  subjectId,
  index,
}: {
  lesson: { id: number; name: string; status: string; xp: number };
  subjectId: string;
  index: number;
}) {
  const isLocked = lesson.status === "locked";
  const isCompleted = lesson.status === "completed";
  const isCurrent = lesson.status === "current";

  return (
    <Link
      to={isLocked ? "#" : `/app/learn/${subjectId}/${lesson.id}`}
      className={isLocked ? "pointer-events-none" : ""}
    >
      <motion.div
        whileHover={!isLocked ? { scale: 1.02, x: 5 } : {}}
        whileTap={!isLocked ? { scale: 0.98 } : {}}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <Card
          className={`p-4 transition-all duration-300 ${
            isLocked
              ? "opacity-50 bg-neutral-100 dark:bg-neutral-900"
              : isCurrent
              ? "border-2 border-fuchsia-600 dark:border-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-950/20 shadow-lg shadow-fuchsia-500/20"
              : "bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border-neutral-200/50 dark:border-neutral-800/50 hover:shadow-xl"
          }`}
        >
          <div className="flex items-center gap-4">
            {/* Level Number */}
            <motion.div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-lg shadow-lg ${
                isCompleted
                  ? "bg-gradient-to-br from-green-400 to-emerald-500 text-white"
                  : isCurrent
                  ? "bg-gradient-to-br from-fuchsia-400 to-violet-500 text-white"
                  : "bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400"
              }`}
              whileHover={!isLocked ? { rotate: 360, transition: { duration: 0.5 } } : {}}
            >
              {isCompleted ? (
                <CheckCircle className="w-6 h-6" />
              ) : isLocked ? (
                <Lock className="w-6 h-6" />
              ) : (
                <Circle className="w-6 h-6" />
              )}
            </motion.div>

            {/* Lesson Info */}
            <div className="flex-1">
              <h4 className="text-neutral-900 dark:text-white mb-1 font-semibold">
                Level {index + 1} – {lesson.name}
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {isCompleted ? "Completed ✓" : isLocked ? "Locked 🔒" : "Start lesson"} • +{lesson.xp} XP
              </p>
            </div>

            {!isLocked && (
              <motion.span 
                className="text-fuchsia-600 dark:text-fuchsia-400 text-2xl"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                →
              </motion.span>
            )}
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}