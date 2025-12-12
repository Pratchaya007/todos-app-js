import { FaSun } from "react-icons/fa";
import { PiMoonStarsFill } from "react-icons/pi";
import { useEffect, useState } from "react";
import Todo from "./components/Todo";

const App = () => {
  const [dark, setDark] = useState(() => {
    const saveMode = localStorage.getItem("darkMode");
    return saveMode ? JSON.parse(saveMode) : false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", JSON.stringify(dark));
  }, [dark]);

  function toogleMode() {
    setDark(!dark);
  }
  return (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 relative duration-300 transition-colors ">
      <div className="flex justify-center">
        <div className=" absolute right-2 top-1">
          <button
            className="bg-sky-400 p-2 rounded-full  shadow-2xl animate-pulse"
            onClick={toogleMode}
          >
            {dark ? (
              <FaSun className="text-amber-300" />
            ) : (
              <PiMoonStarsFill className="text-pink-500" />
            )}
          </button>
        </div>
        <Todo />
      </div>
    </div>
  );
};
export default App;
