import { motion } from "framer-motion";
import { DogIcon, Grid2X2CheckIcon, HeartIcon, HomeIcon } from "lucide-react";
import { useState } from "react";

function Footer() {
  const navItems = [
    {
      id: "home",
      title: "home",
      icon: HomeIcon,
    },
    {
      id: "favorites",
      title: "favorites",
      icon: HeartIcon,
    },
    {
      id: "reminders",
      title: "reminders",
      icon: Grid2X2CheckIcon,
    },
    {
      id: "pet",
      title: "pet",
      icon: DogIcon,
    },
  ];

  const [activeTab, setActiveTab] = useState("reminders");
  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white px-4 py-3 shadow-lg">
      <nav className="mx-auto flex max-w-md items-center justify-between">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex items-center justify-center py-2  outline-none transition-colors duration-200"
            >
              {isActive && (
                <motion.div
                  layoutId="activeBackground"
                  className="absolute inset-0 bg-black rounded-2xl"
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                />
              )}

              <div
                className={`relative z-10 flex items-center gap-2 font-medium tracking-wide text-sm transition-colors duration-300 ${
                  isActive ? "text-white px-4 py-1" : "text-gray-400"
                }`}
              >
                <div className="text-xl">
                  <Icon />
                </div>

                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-nowrap"
                  >
                    {item.title}
                  </motion.span>
                )}
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default Footer;
