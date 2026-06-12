import "../styles/DailyUpdate.css";

import {
  useNavigate
} from "react-router-dom";

const DailyUpdate = () => {

  const navigate = useNavigate();

  return (

    <div className="daily-page">

      <h1>
        This page is sharing my feelings and also add our loveble moments in our 3 years of love journy  ❤️
      </h1>
      <div className="update-grid">

        <div className="update-box">

          <h2>
            💌 Love Note
          </h2>

          <p>
           Open today's special love letter written only for you ❤️
          </p>
          <button
            className="card-btn"
            onClick={() =>
              navigate("/love-letter")
            }
          >
            open love Letter ❤️
          </button>
        </div>

        <div className="update-box">

          <h2>
            📸 Memory
          </h2>

          <p>
            Our beautiful memories together ❤️
          </p>

          <button
            className="card-btn"
            onClick={() =>
              navigate("/gallery")
            }
          >

            View Gallery ❤️

          </button>

        </div>

        <div className="update-box">

          <h2>
            🎁 Surprise
          </h2>

          <p>
            A special surprise
            is waiting for you 🎉
          </p>
          <button className="card-btn" 
          onClick={() => navigate("/surprise") } >
            Open Your Surprise ✨
          </button>
        </div>
       <div
  className="daily-music-box"
  onClick={() => navigate("/music")}
>

  <div className="music-icon">
    🎵
  </div>

  <h2>
    Daily Love Songs
  </h2>

  <p>
    One special song every day ❤️
  </p>

</div>
      </div>

    </div>

  );
};

export default DailyUpdate;