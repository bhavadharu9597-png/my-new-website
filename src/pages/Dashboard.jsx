import "../styles/Dashboard.css";

import {
  useNavigate
} from "react-router-dom";

import {
  useEffect,
  useState
} from "react";

const Dashboard = () => {

  const navigate = useNavigate();

  /* Birthday Date */

  const targetDate =
    new Date("2026-08-06T00:00:00");

  /* Countdown State */

  const [timeLeft,setTimeLeft] =
    useState({});

  /* Birthday Reveal */

  const [isBirthday,setIsBirthday] =
    useState(false);

  /* Countdown Effect */

  useEffect(() => {

    const timer = setInterval(() => {

      const now = new Date();

      const difference =
        targetDate - now;

      /* Birthday Started */

      if (difference <= 0) {

        setIsBirthday(true);

        clearInterval(timer);

        return;
      }

      /* Countdown */

      const days =
        Math.floor(
          difference /
          (1000 * 60 * 60 * 24)
        );

      const hours =
        Math.floor(
          (
            difference /
            (1000 * 60 * 60)
          ) % 24
        );

      const minutes =
        Math.floor(
          (
            difference /
            (1000 * 60)
          ) % 60
        );

      const seconds =
        Math.floor(
          (
            difference / 1000
          ) % 60
        );

      setTimeLeft({

        days,
        hours,
        minutes,
        seconds

      });

    },1000);

    return () =>
      clearInterval(timer);

  },[]);

  return (

    <div className="dashboard">

      {/* Background Glow */}
      <div className="dashboard-glow"></div>

      {/* Countdown / Reveal */}

      {

        !isBirthday ? (

          <div className="countdown-box">

            <h2>

              Something magical
              is waiting ❤️

            </h2>

            <h1>

              {timeLeft.days}d :

              {timeLeft.hours}h :

              {timeLeft.minutes}m :

              {timeLeft.seconds}s

            </h1>

            <p>

              Countdown to
              Hari's Birthday 🎂✨

            </p>

          </div>

        ) : (

          <div className="birthday-reveal">

            <h1>

              🎉 Happy Birthday Hari ❤️

            </h1>

            <p>

              Your surprise
              is finally here ✨

            </p>

            {/* Surprise Video */}

            <video
              className="birthday-video"
              autoPlay
              controls
            >

              <source
                src="/birthday-surprise.mp4"
                type="video/mp4"
              />

            </video>

          </div>

        )

      }

      {/* Top Section */}

      <div className="top-section">

        <h1>

          Welcome Back Hari ❤️

        </h1>

        <p>

          Every moment with you
          feels magical ✨

        </p>
       <button
  className="daily-update-btn"
  onClick={() => navigate("/daily-update")}
>
  Move To our loveble section ❤️
</button>
      </div>

    </div>

  );
};

export default Dashboard;