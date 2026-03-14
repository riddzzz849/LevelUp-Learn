import { motion } from "motion/react";
import { Trophy, Users, Medal, Crown } from "lucide-react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback } from "../components/ui/avatar";

const leaderboard = [
  { rank: 1, name: "Aisha Kumar", xp: 2400, level: 12, streak: 15 },
  { rank: 2, name: "Rahul Sharma", xp: 2100, level: 11, streak: 12 },
  { rank: 3, name: "Priya Patel", xp: 1980, level: 10, streak: 10 },
  { rank: 4, name: "Arjun Reddy", xp: 1850, level: 10, streak: 8 },
  { rank: 5, name: "Sneha Gupta", xp: 1720, level: 9, streak: 7 },
  { rank: 6, name: "Vikram Singh", xp: 1650, level: 9, streak: 9 },
  { rank: 7, name: "Ananya Das", xp: 1580, level: 9, streak: 6 },
  { rank: 8, name: "You", xp: 1240, level: 7, streak: 5, isCurrentUser: true },
];

const studyGroups = [
  {
    name: "Python Learners",
    members: 45,
    description: "Learn Python together",
    activity: "Very Active",
  },
  {
    name: "Data Science Club",
    members: 32,
    description: "Explore data science concepts",
    activity: "Active",
  },
  {
    name: "Web Dev Ninjas",
    members: 58,
    description: "Build amazing web apps",
    activity: "Very Active",
  },
];

export function CommunityPage() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl mb-2 text-neutral-900 dark:text-white">Community 👥</h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Compete with others and join study groups
          </p>
        </motion.div>

        {/* Leaderboard */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            <h2 className="text-xl text-neutral-900 dark:text-white">Leaderboard</h2>
          </div>

          <Card className="p-4">
            <div className="space-y-2">
              {leaderboard.map((user, index) => (
                <motion.div
                  key={user.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div
                    className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                      user.isCurrentUser
                        ? "bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800"
                        : "hover:bg-neutral-50 dark:hover:bg-neutral-800"
                    }`}
                  >
                    {/* Rank */}
                    <div className="flex items-center justify-center w-10">
                      {user.rank === 1 && (
                        <Crown className="w-6 h-6 text-yellow-500" />
                      )}
                      {user.rank === 2 && (
                        <Medal className="w-6 h-6 text-gray-400" />
                      )}
                      {user.rank === 3 && (
                        <Medal className="w-6 h-6 text-amber-600" />
                      )}
                      {user.rank > 3 && (
                        <span className="text-lg text-neutral-600 dark:text-neutral-400">
                          {user.rank}
                        </span>
                      )}
                    </div>

                    {/* Avatar */}
                    <Avatar>
                      <AvatarFallback className={user.rank <= 3 ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white" : ""}>
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>

                    {/* User Info */}
                    <div className="flex-1">
                      <p className="text-neutral-900 dark:text-white">
                        {user.name}
                        {user.isCurrentUser && (
                          <Badge variant="secondary" className="ml-2 text-xs">
                            You
                          </Badge>
                        )}
                      </p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Level {user.level} • {user.streak} day streak
                      </p>
                    </div>

                    {/* XP */}
                    <div className="text-right">
                      <p className="text-lg text-neutral-900 dark:text-white">{user.xp}</p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">XP</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </section>

        {/* Study Groups */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl text-neutral-900 dark:text-white">Study Groups</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {studyGroups.map((group, index) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Card className="p-5 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg mb-1 text-neutral-900 dark:text-white">
                        {group.name}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                      <Users className="w-4 h-4" />
                      <span>{group.members} members</span>
                    </div>
                    <Badge
                      variant={group.activity === "Very Active" ? "default" : "secondary"}
                      className={group.activity === "Very Active" ? "bg-green-600" : ""}
                    >
                      {group.activity}
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8"
        >
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
            <h3 className="text-lg mb-3 text-neutral-900 dark:text-white">Your Stats</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl mb-1 text-neutral-900 dark:text-white">8th</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">Global Rank</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1 text-neutral-900 dark:text-white">1240</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">Total XP</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1 text-neutral-900 dark:text-white">260</p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">To Next Rank</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
