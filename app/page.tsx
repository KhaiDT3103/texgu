"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuoteLeft, faQuoteRight } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter();
  function handleDirectToPlay() {
    router.push("/PlayingPage");
  }
  return (
    <div className="min-h-screen min-w-screen flex items-center justify-center bg-linear-to-br from-amber-100 to-orange-200">
      <div className="flex flex-col items-center gap-8">

        {/* Title */}
        <h1 className="font-bungee text-6xl md:text-7xl text-orange-700 drop-shadow">
          GUESS IT!
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-orange-600 tracking-wide">
          <FontAwesomeIcon icon={faQuoteLeft} /> Guess the famous quote <FontAwesomeIcon icon={faQuoteRight} />
        </p>

        {/* Play Button */}
        <button
          onClick={handleDirectToPlay}
          className="
            font-bungee
            text-5xl
            px-10
            py-4
            rounded-xl
            bg-orange-500
            text-white
            shadow-lg
            transition-all
            duration-200
            hover:scale-110
            hover:bg-orange-600
            active:scale-95
            cursor-pointer
          "
        >
          PLAY
        </button>

      </div>
    </div>
  );
}
