import {
  useEffect,
  useState,
  useRef
} from "react";

import {
  useNavigate
} from "react-router-dom";

import "../styles/VoiceAssistant.css";

import aiGirlVideo
from "../assets/videos/aiGirl.mp4";

import calculateDaysLeft
from "../utils/calculateDays";

const VoiceAssistant = () => {

  const navigate = useNavigate();

  const videoRef = useRef(null);

  const [isSpeaking, setIsSpeaking] =
    useState(false);

  useEffect(() => {

    if (window.hasSpokenOnce) return;

    window.hasSpokenOnce = true;

    const birthday = "2026-08-06";

    const partnerName = "Hari";

    const daysLeft =
      calculateDaysLeft(birthday);

    const today = new Date();

    const currentDate =
      today.toDateString();

    const quotes = [

      "You are the best part of my life ",

      "Every moment with you feels magical ",

      "You are my favorite person in the world ",

      "Life feels beautiful because of you ",

      "You are my forever happiness ",

      "You make my world brighter "

    ];

    const surpriseMessages = [

      "I prepared a sweet surprise for you today ",

      "Something magical is waiting for you ",

      "A beautiful memory is waiting for you ",

      "Today's surprise was made with love ",

      "Open the dashboard for today's surprise ",

      "Your happiness surprise is ready "

    ];

    const dayIndex =
      today.getDate() % quotes.length;

    const todayQuote =
      quotes[dayIndex];

    const todaySurprise =
      surpriseMessages[dayIndex];

    const message = `

      Hi ${partnerName}

      Today is ${currentDate}

      Your birthday is in
      ${daysLeft} days

      ${todayQuote}

      ${todaySurprise}

      Love you so much ${partnerName}

    `;

    const speech =
      new SpeechSynthesisUtterance(
        message
      );

    speech.rate = 0.85;

    speech.pitch = 1;

    speech.volume = 1;

    /* Start Speaking */

    speech.onstart = () => {

      setIsSpeaking(true);

      if (videoRef.current) {

        videoRef.current.currentTime = 0;

        videoRef.current.play();

      }

    };

    /* End Speaking */

    speech.onend = () => {

      setIsSpeaking(false);

      navigate("/dashboard");

    };

    /* Delay Before Speaking */

    setTimeout(() => {

      window.speechSynthesis
        .speak(speech);

    }, 1500);

    return () => {

      window.speechSynthesis.cancel();

    };

  }, []);

  return (

    <div className="voice-screen">

      {/* Background Glow */}
      <div className="bg-glow"></div>

      {/* Floating Hearts */}
      <div className="floating-hearts">

        <span>❤️</span>
        <span>❤️</span>
        <span>❤️</span>
        <span>❤️</span>
        <span>❤️</span>

      </div>

      {/* Assistant */}
      <div className="assistant-container">

        {/* Speech Box */}
        <div className="speech-box">
        </div>

        {/* AI Girl Video */}
        <div className="girl-wrapper">

          <video
            ref={videoRef}
            className={`ai-video ${
              isSpeaking
              ? "speaking"
              : ""
            }`}
            muted
            playsInline
            preload="auto"
            loop
          >

            <source
              src={aiGirlVideo}
              type="video/mp4"
            />

          </video>

          {/* Voice Wave */}
          <div
            className={`voice-wave ${
              isSpeaking
              ? "active"
              : ""
            }`}
          ></div>

        </div>

        {/* Title */}
        <h1 className="assistant-title">

          This is you bhafi

        </h1>

        {/* Loading */}
        <p className="loading-text">

          Preparing your dashboard...

        </p>

      </div>

    </div>

  );
};

export default VoiceAssistant;