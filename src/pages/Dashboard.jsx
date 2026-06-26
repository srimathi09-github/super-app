import { useEffect, useState } from "react";
import { FaCloudRain, FaTint } from "react-icons/fa";
import { WiStrongWind, WiBarometer } from "react-icons/wi";

import useStore from "../store/useStore";
import { getWeather } from "../services/weatherApi";

import NotesWidget from "../components/NotesWidget";
import TimerWidget from "../components/TimerWidget";
import NewsWidget from "../components/NewsWidget";

function Dashboard() {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      const data = await getWeather();
      setWeather(data);
    };

    fetchWeather();
  }, []);

  const today = new Date();

  const currentDate = today.toLocaleDateString("en-GB");

  const currentTime = today.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="min-h-screen bg-black text-white flex justify-center py-10">

      <div className="w-[980px]">

        {/* ---------------- TOP SECTION ---------------- */}

        <div className="flex gap-20 items-start">

          {/* LEFT COLUMN */}

          <div className="flex flex-col gap-5 w-[330px]">

            {/* PROFILE */}

            <div className="h-[170px] rounded-[20px] bg-gradient-to-r from-[#6D1DF3] to-[#5746EA] p-4 flex">

              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300"
                alt=""
                className="w-[72px] h-[72px] rounded-full border-[3px] border-white object-cover"
              />

              <div className="ml-4 flex-1">

                <p className="text-sm">
                  {user?.name || "KK Vinay"}
                </p>

                <p className="text-[11px] text-gray-200">
                  {user?.email || "Vinay090@gmail.com"}
                </p>

                <h2 className="text-[26px] font-bold mt-1">
                  {user?.username || "vinay060"}
                </h2>

                <div className="flex flex-wrap gap-2 mt-4">

                  {(categories?.length
                    ? categories
                    : ["Horror", "Thriller", "Action", "Fiction"]
                  ).map((cat) => (
                    <div
                      key={cat}
                      className="bg-[#7d53fc] rounded-full text-center py-1 text-[10px]"
                    >
                      {cat}
                    </div>
                  ))}

                </div>

              </div>

            </div>

            {/* WEATHER */}

            <div className="rounded-[20px] overflow-hidden">

              <div className="bg-[#FF3DA5] h-[90px] flex justify-between items-center px-4">

                <span className="text-sm font-medium">
                  {currentDate}
                </span>

                <span className="text-sm font-medium">
                  {currentTime}
                </span>

              </div>

              <div className="bg-[#1F2348] h-[96px] flex items-center justify-around">

                <div className="text-center">

                  <FaCloudRain size={28} />

                  <p className="text-[10px] mt-2">
                    {weather?.weather?.[0]?.description || "Heavy Rain"}
                  </p>

                </div>

                <div className="w-px h-12 bg-white/20"></div>

                <h2 className="text-[42px] font-light">
                  {weather?.main?.temp || 24}°C
                </h2>

                <div className="w-px h-12 bg-white/20"></div>

                <div className="space-y-1 text-[11px]">

                  <div className="flex gap-1 items-center">
                    <WiStrongWind size={18} />
                    {weather?.wind?.speed || "3.7"} km/h
                  </div>

                  <div className="flex gap-1 items-center">
                    <WiBarometer size={18} />
                    {weather?.main?.pressure || 1010} mbar
                  </div>

                  <div className="flex gap-1 items-center">
                    <FaTint size={10} />
                    {weather?.main?.humidity || 83}%
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* NOTES */}

          <NotesWidget />

          {/* NEWS */}

          
          <NewsWidget />
        </div>

        {/* ---------------- BOTTOM SECTION ---------------- */}

        <div className="flex justify-between items-end mt-5">

          <TimerWidget />

          <button
            className="
            w-[90px]
            h-[34px]
            rounded-full
            bg-[#148A08]
            text-sm
            hover:bg-green-700
            transition
            "
          >
            Browse
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;