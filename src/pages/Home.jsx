import "../styles/Home.css";
import { motion } from "framer-motion";
import {useState} from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const[showPopup,setShowPopup] = useState(false);
  const [noPosition,setNoPosition] = useState(
    {
      top:"65%",
      left:"58%"
    }
  );
const hearts = [
  {
    id: 1,
    left: "5%",
    duration: "6s",
    size: "18px",
  },
  {
    id: 2,
    left: "15%",
    duration: "8s",
    size: "24px",
  },
  {
    id: 3,
    left: "25%",
    duration: "5s",
    size: "20px",
  },
  {
    id: 4,
    left: "35%",
    duration: "7s",
    size: "28px",
  },
  {
    id: 5,
    left: "45%",
    duration: "9s",
    size: "16px",
  },
  {
    id: 6,
    left: "55%",
    duration: "6s",
    size: "22px",
  },
  {
    id: 7,
    left: "65%",
    duration: "10s",
    size: "30px",
  },
  {
    id: 8,
    left: "75%",
    duration: "7s",
    size: "19px",
  },
  {
    id: 9,
    left: "85%",
    duration: "8s",
    size: "26px",
  },
  {
    id: 10,
    left: "95%",
    duration: "5s",
    size: "21px",
  },
];
 /* Move no button randomly */
 const positions = [
  { top: "15%", left: "10%" },
  { top: "20%", left: "70%" },
  { top: "55%", left: "15%" },
  { top: "65%", left: "75%" },
  { top: "35%", left: "50%" },
  { top: "75%", left: "30%" },
  { top: "40%", left: "80%" },
  { top: "10%", left: "45%" },
];

const [positionIndex, setPositionIndex] = useState(0);

const moveNoButton = () => {
  const nextIndex =
    (positionIndex + 1) % positions.length;

  setPositionIndex(nextIndex);

  setNoPosition(
    positions[nextIndex]
  );
};
  return (
    <div className="home">

      {/* Background Glow */}
      <div className="red-glow"></div>

      {/* Floating Hearts */}
     <div className="hearts">
  {[...Array(25)].map((_, i) => (
    <span key={i}></span>
  ))}
</div>

      {/* Main Content */}
      <motion.div
        className="content"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        <h3 className="small-text">
          FOR THE MOST SPECIAL PERSON ❤️
        </h3>

        <h1 className="title">
          Welcome My Love
        </h1>

        <p className="subtitle">
          This is something special made only for you...
        </p>

        <motion.button
          className="enter-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowPopup(true)}
        >
          Enter Our Story ✨
        </motion.button>
      {/*POPUP */}
      {
        showPopup && (
          <motion.div
            className="popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
 {
  hearts.map((heart) => (
    <span
      key={heart.id}
      className="heart"
      style={{
        left: heart.left,
        animationDuration: heart.duration,
        fontSize: heart.size,
      }}
    >
      ❤️
    </span>
  ))
}
            <h2>Do You Love Me?😁</h2>
            <p>Think carefully 😌✨</p>
            <button 
            className="yes-btn"
            onClick={() => navigate("/assistant")}>Yes ❤️</button>
            <button 
            className="no-btn"
            style={{
              top:noPosition.top,
              left:noPosition.left
            } }
            onMouseEnter={
              moveNoButton
            }
            onClick={
              moveNoButton
            }>No 💔</button>
          </motion.div>
        )
      }
      </motion.div>
    </div>
  );
};

export default Home;