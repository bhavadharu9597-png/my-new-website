import {
  useNavigate
} from "react-router-dom";

import "../styles/Gallery.css";

/* Images */

import photo1 from "../assets/images/photo1.jpg";
import photo2 from "../assets/images/photo2.jpg";
import photo3 from "../assets/images/photo3.jpg";
import photo4 from "../assets/images/photo4.jpg";
import photo5 from "../assets/images/photo27.jpg";
import photo6 from "../assets/images/photo6.jpg";
import photo7 from "../assets/images/photo7.jpg";
import photo8 from "../assets/images/photo8.png";
import photo9 from "../assets/images/photo9.png";
import photo10 from "../assets/images/photo10.png";
import photo11 from "../assets/images/photo11.png";
import photo12 from "../assets/images/photo12.png";
import photo13 from "../assets/images/photo13.png";
import photo14 from "../assets/images/photo14.png";
import photo15 from "../assets/images/photo15.png";
import photo16 from "../assets/images/photo16.png";
import photo17 from "../assets/images/photo17.png";
import photo18 from "../assets/images/photo18.png";
import photo19 from "../assets/images/photo19.png";
import photo20 from "../assets/images/photo20.png";
import photo21 from "../assets/images/photo21.png";
import photo22 from "../assets/images/photo22.png";
import photo23 from "../assets/images/photo23.png";
import photo24 from "../assets/images/photo24.png";
import photo25 from "../assets/images/photo25.png";
import photo26 from "../assets/images/photo26.png";
import photo27 from "../assets/images/photo37.png";
import photo28 from "../assets/images/photo38.jpeg";
import photo29 from "../assets/images/photo39.png";
import photo30 from "../assets/images/photo40.jpeg";
import photo31 from "../assets/images/photo41.png";
import photo32 from "../assets/images/photo42.png";
import photo33 from "../assets/images/photo43.png";
import photo34 from "../assets/images/photo44.jpg";
import photo35 from "../assets/images/photo45.png";
import photo36 from "../assets/images/photo46.png";
import photo37 from "../assets/images/photo47.png";
import photo38 from "../assets/images/photo48.png";
import photo39 from "../assets/images/photo49.png";
import photo40 from "../assets/images/photo50.png";
import photo41 from "../assets/images/photo51.png";
import photo42 from "../assets/images/photo52.png";
import photo43 from "../assets/images/photo53.png";
import photo44 from "../assets/images/photo54.png";
import photo45 from "../assets/images/photo55.png";
import photo46 from "../assets/images/photo56.png";
import photo47 from "../assets/images/photo57.png";
import photo48 from "../assets/images/photo58.png";
import photo49 from "../assets/images/photo59.png";
import photo50 from "../assets/images/photo60.png";
import photo51 from "../assets/images/photo61.png";
import photo52 from "../assets/images/photo62.png";
import photo53 from "../assets/images/photo63.png";
import photo54 from "../assets/images/photo64.png";
import photo55 from "../assets/images/photo65.png";
import photo56 from "../assets/images/photo66.jpeg";
import photo57 from "../assets/images/photo67.png";
const Gallery = () => {

  const navigate = useNavigate();

const birthday =
  new Date("2026-08-06");

const startDate =
  new Date("2026-06-11");

const today =
  new Date();

today.setHours(0,0,0,0);

const start =
  new Date(startDate);

start.setHours(0,0,0,0);

/* Total Days Passed */

const dayNumber =
  Math.floor(
    (
      today - start
    ) /
    (1000 * 60 * 60 * 24)
  );

  /* Photos */

const memories = [

  {
    image: photo1,
    quote: "You are my forever ❤️",
    dialogue: "The moment I met you... my world became brighter ✨"
  },

  {
    image: photo2,
    quote: "Your smile is my peace 💕",
    dialogue: "Every smile of yours heals my heart ❤️"
  },

  {
    image: photo3,
    quote: "Together is my favorite place 🌸",
    dialogue: "Life feels beautiful when I’m with you ✨"
  },

  {
    image: photo4,
    quote: "You complete my happiness 💖",
    dialogue: "You turned my ordinary life into magic ✨"
  },

  {
    image: photo5,
    quote: "Forever starts with us ❤️",
    dialogue: "Every moment with you feels special 💕"
  },

  {
    image: photo6,
    quote: "You are my safe place 🥹",
    dialogue: "Your hugs feel like home ❤️"
  },

  {
    image: photo7,
    quote: "My heart belongs to you 💘",
    dialogue: "You are the best chapter of my life ✨"
  },

  {
    image: photo8,
    quote: "Love looks beautiful on us 🌸",
    dialogue: "Every memory with you is precious ❤️"
  },

  {
    image: photo9,
    quote: "You are my sunshine ☀️",
    dialogue: "Even dark days become bright with you 💕"
  },

  {
    image: photo10,
    quote: "Us forever 💞",
    dialogue: "I found my happiness in you ✨"
  },

  {
    image: photo11,
    quote: "Every love song reminds me of you 🎶",
    dialogue: "Your voice is my favorite melody ❤️"
  },

  {
    image: photo12,
    quote: "My favorite notification is you 📱",
    dialogue: "One text from you changes my whole mood 💕"
  },

  {
    image: photo13,
    quote: "You are my dream come true 🌙",
    dialogue: "I never knew love could feel this magical ✨"
  },

  {
    image: photo14,
    quote: "You are my happy ending 💖",
    dialogue: "Every day with you feels like a fairytale 🌸"
  },

  {
    image: photo15,
    quote: "Our bond is unbreakable ❤️",
    dialogue: "No distance can reduce my love for you 💞"
  },

  {
    image: photo16,
    quote: "My heart smiles because of you 😊",
    dialogue: "You are the reason behind my happiness ✨"
  },

  {
    image: photo17,
    quote: "Love feels easy with you 💕",
    dialogue: "Being with you feels so natural ❤️"
  },

  {
    image: photo18,
    quote: "You are my strongest feeling 💘",
    dialogue: "I fall for you more every single day 🌸"
  },

  {
    image: photo19,
    quote: "You make my life colorful 🌈",
    dialogue: "Without you everything feels incomplete ❤️"
  },

  {
    image: photo20,
    quote: "You are my favorite memory 📸",
    dialogue: "Every moment with you deserves forever ✨"
  },

  {
    image: photo21,
    quote: "You are my calmness 🌸",
    dialogue: "Your presence gives peace to my soul ❤️"
  },

  {
    image: photo22,
    quote: "You are my beautiful habit 💖",
    dialogue: "Thinking about you became my daily routine ✨"
  },

  {
    image: photo23,
    quote: "My world starts with you 🌍",
    dialogue: "You became the center of my happiness ❤️"
  },

  {
    image: photo24,
    quote: "You are my sweetest addiction 🍫",
    dialogue: "I can never get enough of your love 💕"
  },

  {
    image: photo25,
    quote: "You are my lucky charm ✨",
    dialogue: "Everything feels better when you are near ❤️"
  },

  {
    image: photo26,
    quote: "You are my forever person 💞",
    dialogue: "No matter what happens I choose you always ❤️"
  },

  {
    image: photo27,
    quote: "Every moment with you feels like a fairytale 🌙",
    dialogue: "Your love turns ordinary days into magic ✨"
  },

  {
    image: photo28,
    quote: "You are my favorite view 🌅",
    dialogue: "Your smile brightens every corner of my heart ❤️"
  },

  {
    image: photo29,
    quote: "We glow brighter together 🌟",
    dialogue: "Every memory with you becomes my favorite one 💕"
  },

  {
    image: photo30,
    quote: "Loving you feels so easy 😊",
    dialogue: "I cherish every second shared with you ❤️"
  },

  {
    image: photo31,
    quote: "Forever starts with you 💖",
    dialogue: "Your love is the best part of every day ✨"
  },
  {
    image: photo32,
    quote: "Every look from you feels like home 🏠",
    dialogue: "Your presence makes everything calm and beautiful ❤️"
  },
  {
    image: photo33,
    quote: "With you, every day is my favorite day 🌟",
    dialogue: "I smile just thinking about how lucky I am to have you 💕"
  },
  {
    image: photo34,
    quote: "Your love is the sweetest adventure 🥰",
    dialogue: "Every step with you feels magical and true ❤️"
  },
  {
    image: photo35,
    quote: "Your laughter is my favorite song 🎶",
    dialogue: "Hearing your voice makes everything brighter ❤️"
  },
  {
    image: photo36,
    quote: "You make ordinary moments glow ✨",
    dialogue: "Every day with you feels like a beautiful surprise 💕"
  },
  {
    image: photo37,
    quote: "I love you more every single day 💖",
    dialogue: "Your love is the sweetest part of my life ❤️"
  },
  {
    image: photo38,
    quote: "With you, every dream feels possible 🌈",
    dialogue: "Your support gives me courage to chase everything ✨"
  },
  {
    image: photo39,
    quote: "Your heart is my home ❤️",
    dialogue: "I’m happiest when I’m wrapped in your love 💗"
  },
  {
    image: photo40,
    quote: "You are the brightest part of my story 🌟",
    dialogue: "Every chapter with you is more beautiful than the last ❤️"
  },
  {
    image: photo41,
    quote: "Every moment with you is a treasure 💎",
    dialogue: "I cherish every second we spend together 💕"
  },
  {
    image: photo42,
    quote: "Being with you feels like coming home 🏡",
    dialogue: "Your love is the calm in my every storm ❤️"
  },
  {
    image: photo43,
    quote: "You and I, together always 🌼",
    dialogue: "Every small moment with you means everything to me ❤️"
  },
  {
    image: photo44,
    quote: "Your smile lights my skies ☀️",
    dialogue: "With you, even the simplest days feel special ✨"
  },
  {
    image: photo45,
    quote: "Hand in hand, heart to heart 🤝",
    dialogue: "I love building our little world with you 💕"
  },
  {
    image: photo46,
    quote: "You're my favorite adventure 🚀",
    dialogue: "Exploring life together is my happiest journey ❤️"
  },
  {
    image: photo47,
    quote: "Love grows here 🌱",
    dialogue: "Thank you for making every day sweeter and brighter 💖"
  },
  {
    image: photo48,
    quote: "Two hearts, one beat 💓",
    dialogue: "I treasure every heartbeat shared with you 💗"
  },
  {
    image: photo49,
    quote: "Forever with you feels right 💞",
    dialogue: "My favorite place is by your side, always ✨"
  }
,
  {
    image: photo50,
    quote: "You make my heart skip a beat 💓",
    dialogue: "Every moment with you feels electric and true ⚡️"
  },
  {
    image: photo51,
    quote: "Side by side, we shine brighter ✨",
    dialogue: "Your presence makes every place feel like home ❤️"
  },
  {
    image: photo52,
    quote: "You are my sunlight on rainy days ☀️",
    dialogue: "With you, even storms feel warm and gentle 🌧️❤️"
  },
  {
    image: photo53,
    quote: "Our story is my favorite melody 🎵",
    dialogue: "I could listen to your laughter forever 💕"
  },
  {
    image: photo54,
    quote: "Forever starts in your arms 🤗",
    dialogue: "I find all my peace when I'm with you 🌸"
  },
  {
    image: photo55,
    quote: "Love you beyond words 💖",
    dialogue: "Every day I choose you, now and always ✨"
  },
  {
    image: photo56,
    quote: "In your eyes, I find my home 👀",
    dialogue: "Your gaze makes me feel seen and loved ❤️"
  },
  {
    image: photo57,
    quote: "Forever is not long enough 💕",
    dialogue: "I'd choose you in every lifetime, every version of us ✨"
  }
];

  /* Birthday Unlock */

  const isBirthday =
    today >= birthday;

  /* Current Daily Memory */

 const safeDayNumber =
  Math.max(0, dayNumber);

const currentMemory =
  memories[
    safeDayNumber % memories.length
  ]||memories[0];

  return (

    <div className="gallery-page">

      {/* Background */}

      <div className="bg-animation"></div>

      {/* Floating Hearts */}

      <div className="floating-hearts">

        <span>❤️</span>
        <span>💖</span>
        <span>✨</span>
        <span>🌸</span>
        <span>💕</span>

      </div>

      {/* Back Button */}

      <button
        className="back-btn"
        onClick={() =>
          navigate("/daily-update")
        }
      >

        ← Back

      </button>

      {/* BEFORE BIRTHDAY */}

      {

        !isBirthday ? (

          <>

            <h1 className="gallery-title">

              Today's Memory ❤️

            </h1>

            <p className="gallery-subtitle">

              One special memory every day ✨

            </p>
            <div className="luxury-memory-section">

              {/* LEFT CONTENT */}
              <div className="luxury-left">
                <span className="memory-tag">DAILY MEMORY</span>
                <h1>
                  LIFE IS MORE
                  <br />
                  BEAUTIFUL WITH YOU ❤️
                </h1>
                <div className="line"></div>
                <p className="memory-dialogue">
                  {currentMemory.dialogue}
                </p>
              </div>

              {/* CENTER IMAGE */}
              <div className="luxury-center">
                <div className="image-circle">
                  <img
                    src={currentMemory.image}
                    alt="memory"
                  />
                </div>
              </div>

              {/* RIGHT QUOTE */}
              <div className="luxury-right">
                <div className="quote-box">
                  <h2>
                    {currentMemory.quote}
                  </h2>
                  <span>
                    Forever Us ✨
                  </span>
                </div>
              </div>

            </div>

          </>

        ) : (

          /* AFTER AUGUST 6 */

          <>

            <h1 className="gallery-title">

              All Our Memories ❤️

            </h1>

            <p className="gallery-subtitle">

              Every beautiful moment of us ✨

            </p>

            <div className="gallery-grid">

              {

                memories.map(
                  (item,index) => (

                  <div
                    className="memory-card"
                    key={index}
                  >

                    <img
                      src={item.image}
                      alt="memory"
                    />

                    <div className="memory-overlay">

                      <h2>
                        {item.quote}
                      </h2>

                    </div>

                  </div>

                ))

              }

            </div>

          </>

        )

      }

    </div>

  );
};

export default Gallery;