
import "../styles/Surprise.css";

import {
  useNavigate
} from "react-router-dom";

const Surprise = () => {

  const navigate = useNavigate();

  /* BIRTHDAY */

  const birthday =
    new Date("2026-08-06T00:00:00"); 

  const today =
    new Date();

  const isBirthday =
    today >= birthday;

  return (

    <div className="surprise-page">

      {/* Background Glow */}

      <div className="surprise-glow"></div>

      {/* Back */}

      <button
        className="back-btn"
        onClick={() =>
          navigate("/daily-update")
        }
      >

        ← Back

      </button>

      {

        !isBirthday ? (

          /* LOCKED BOX */

          <div className="locked-box">

            <div className="lock-icon">

              🔒

            </div>

            <h1>

              Surprise Locked ❤️

            </h1>

            <p>

              This special surprise
              will open on
              August 6 🎂✨

            </p>

          </div>

        ) : (

          /* OPEN SURPRISE */

          <div className="video-box">

            <h1>

              Happy Birthday My Love ❤️🎂

            </h1>

            <p>

              This surprise was
              made only for you ✨

            </p>

            <video
              className="birthday-video"
              controls
              autoPlay
            >

              <source
                src="/birthday-surprise.mp4"
                type="video/mp4"
              />

            </video>

          </div>

        )

      }

    </div>

  );
};

export default Surprise;