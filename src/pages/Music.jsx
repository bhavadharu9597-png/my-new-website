import "../styles/Music.css";
import { useNavigate } from "react-router-dom";
import { useRef } from "react";

import photo1 from "../assets/images/photo30.jpg";
import photo2 from "../assets/images/photo27.jpg";
import photo3 from "../assets/images/photo28.jpg";
import photo4 from "../assets/images/photo29.jpg";
import photo5 from "../assets/images/photo30.jpg";
import photo6 from "../assets/images/photo31.jpg";
import photo7 from "../assets/images/photo32.jpg";
import photo8 from "../assets/images/photo33.jpg";
import photo9 from "../assets/images/photo34.jpg";
import photo10 from "../assets/images/photo35.jpg";
import photo11 from "../assets/images/photo36.jpg";
import photo12 from "../assets/images/photo0.jpg";

function Music() {
  const navigate = useNavigate();
  const audioRef = useRef(null);

  const birthday = new Date("2026-08-06");
  const startDate = new Date("2026-06-12");
  const today = new Date();

const dayNumber = Math.floor(
  (today - startDate) / (1000 * 60 * 60 * 24)
);

  const songs = [
    {
      no:1,
      title: "Yennachu Yedhachu",
      artist: "Tamil Song",
      image: photo1,
      audio: "/music/Yennachu-Yedhachu.mp3",
      message: "You came into my life unexpectedly ❤️",
    },
    {
      no:2,
      title: "Uyir Uruvaatha",
      artist: "Tamil Song",
      image: photo2,
      audio: "/music/Uyir-Uruvaatha-Uru-MassTamilan.com.mp3",
      message: "Even if the world changes, my heart will always choose you 💕",
    },
    {
      no:3,
      title: "Mannavane",
      artist: "Tamil Song",
      image: photo3,
      audio: "/music/Mannavane-Mannavane.mp3",
      message: "You are the king of my heart forever 👑",
    },
    {
      no:4,
      title: "Antha Nilava",
      artist: "Tamil Song",
      image: photo4,
      audio: "/music/Antha-Nilava-Than.mp3",
      message: "Your smile shines brighter than the moon 🌙",
    },
    {
      no:5,
      title:"Ilam Vayasu Ponna",
      artist: "Tamil Song",
      image: photo5,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Every memory with you feels young and magical ✨",
    },
    {
        no:6,
      title: "Indha Maan",
      artist: "Tamil Song",
      image: photo6,
      audio: "/music/Indha Maan Undhan.mp3",
      message: "My heart finds peace whenever I'm with you ❤️",
    },
    {
      no:7,
      title:"Adiye",
      artist: "Tamil Song",
      image: photo7,
      audio: "/music/Adiye-MassTamilan.fm.mp3",
      message:  "You are the reason behind every smile of mine 😊",
    },
    {
      no:8,
      title:"Aradhi",
      artist: "Tamil Song",
      image: photo8,
      audio: "/music/Aradhya-MassTamilan.dev.mp3",
      message: "Loving you is the easiest thing I've ever done 💖",
    },
    {
      no:9,
      title:"Azhagiya Soodaana",
      artist: "Tamil Song",
      image: photo9,
      audio: "/music/Azhagiya-Soodana-Poovey.mp3",
      message: "Your beauty makes my world brighter every day 🌹",
    },
    {
      no:10,
      title:"En Roja Neeye",
      artist: "Tamil Song",
      image: photo10,
      audio: "/music/En-Rojaa-Neeye-MassTamilan.dev.mp3",
      message: "You are the rose that blooms in my heart forever 🌹",
    },
     {
      no:11,
      title:"Idhu Dhaan",
      artist: "Tamil Song",
      image: photo11,
      audio: "/music/Idhu-Dhaan-MassTamilan.org.mp3",
      message: "This is the love story I always dreamed of 💞",
    },
     {
      no:12,
      title:"Iravaga Nee",
      artist: "Tamil Song",
      image: photo1,
      audio: "/music/Iravaga-Nee.mp3",
      message: "Every night becomes special because of you 🌙",
    },
     {
      no:13,
      title:"Kana Kangiren",
      artist: "Tamil Song",
      image: photo2,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Even my dreams are filled with thoughts of you 💭",
    },
     {
      no:14,
      title:"Kannukkulle",
      artist: "Tamil Song",
      image: photo3,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You live in my eyes and my heart ❤️",
    },
     {
      no:15,
      title:"Chotta Chotta",
      artist: "Tamil Song",
      image: photo4,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Small moments with you mean everything to me 💕",
     },
     {
      no:16,
      title:"Ennavo Ennavo",
      artist: "Tamil Song",
      image: photo5,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are the beautiful mystery I never want to solve ✨",
    },
     {
      no:17,
      title:"Ilam Vayasu Ponna",
      artist: "Tamil Song",
      image: photo6,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Every memory with you feels young and magical ✨",
    },
     {
      no:18,
      title:"Kadhal Rojave",
      artist: "Tamil Song",
      image: photo7,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Distance can never reduce my love for you 🌹",
    },
     {
      no:19,
      title:"Malligai Mottu",
      artist: "Tamil Song",
      image: photo7,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Your love blossoms in my heart every day 🌼",
    },
     {
      no:20,
      title:"Moonu Mozhama",
      artist: "Tamil Song",
      image: photo8,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Every word from you feels like music to me 🎶",
    },

     {
      no:21,
      title:"Poovukkul",
      artist: "Tamil Song",
      image: photo9,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Live a flower hides fragrance, my heart hides endless love 🌸",
    },
     {
      no:22,
      title:"Pudhu Vellai",
      artist: "Tamil Song",
      image: photo6,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You make every new day feel magical ☁️",
    },
     {
      no:23,
      title:"Thendral Vandhu",
      artist: "Tamil Song",
      image: photo5,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Your love touches my soul like a gentle breeze 🍃",
    },
     {
      no:24,
      title:"Raasave",
      artist: "Tamil Song",
      image: photo8,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are my favorite person in every lifetime ❤️",
    },
     {
      no:25,
      title:"Muzhumathi",
      artist: "Tamil Song",
      image: photo2,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You complete my world like the full moon 🌕",
    },

     {
      no:26,
      title:"Selaila Veedu",
      artist: "Tamil Song",
      image: photo4,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Home is wherever you are 🏡",
    },
     {
      no:27,
      title:"Malare",
      artist: "Tamil Song",
      image: photo9,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are the most beautiful flower in my life 🌷",
    },
    {
      no:28,
      title:"En Idhayam",
      artist: "Tamil Song",
      image: photo11,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "My heart beats your name every second ❤️",
    },
    {
      no:29,
      title:"Kaadhal En Kaviye",
      artist: "Tamil Song",
      image: photo10,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are the poetry my heart writes every day ✍️",
    },
    {
      no:30,
      title:"Kodi Aruvi",
      artist: "Tamil Song",
      image: photo3,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "My love for you flows endlessly like a waterfall 💦",
    },
    {
      no:31,
      title:"Laila Laila",
      artist: "Tamil Song",
      image: photo7,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Every moment with you feels like a celebration 🎉",
    },
    {
      no:31,
      title:"Oru Chinna Thamarai",
      artist: "Tamil Song",
      image: photo9,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are the sweetest blessing in my life 🌸",
    },
    {
      no:32,
      title:"Pagal Iravai",
      artist: "Tamil Song",
      image: photo1,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Day or night, my thoughts always find you 🌞🌙",
    },
    {
      no:33,
      title:"Unakaga",
      artist: "Tamil Song",
      image: photo8,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Everything I do is for us ❤️",
    },
    {
      no:34,
      title:"Vaaya En Veera",
      artist: "Tamil Song",
      image: photo10,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Your strength gives me confidence every day 💪",
    },
    {
      no:35,
      title:"Yenadi",
      artist: "Tamil Song",
      image: photo2,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Even your silence speaks to my heart 💕",
    },
    {
      no:36,
      title:"Nee Partha",
      artist: "Tamil Song",
      image: photo7,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "One look from you is enough to make my day 💖",
    },
    {
      no:37,
      title:"Koodamela",
      artist: "Tamil Song",
      image: photo11,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Life feels perfect when we're together 🌹",
    },
    {
      no:38,
      title:"Konji Pesida",
      artist: "Tamil Song",
      image: photo8,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Your voice is my favorite sound 🎶",
    },
    {
      no:39,
      title:"Karuvakkattu",
      artist: "Tamil Song",
      image: photo9,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "No storm can shake the love I have for you ❤️",
    },
    {
      no:40,
      title:"Enna Solla",
      artist: "Tamil Song",
      image: photo10,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Words aren't enough to express how much I love you 💞",
    },
    {
      no:41,
      title:"Asku Laska",
      artist: "Tamil Song",
      image: photo6,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You make life colorful and fun 🌈",
    },
    {
      no:42,
      title:"Nenjukkule",
      artist: "Tamil Song",
      image: photo8,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You will always have a place in my heart ❤️",
    },
    {
      no:43,
      title:"Vaarayo",
      artist: "Tamil Song",
      image: photo3,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Come closer and stay forever 🤍",
    },
    {
      no:44,
      title:"Vizhigalil",
      artist: "Tamil Song",
      image: photo1,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "I see my future in your eyes 👀",
    },
    {
      no:45,
      title:"Vaa Senthaazhini",
      artist: "Tamil Song",
      image: photo8,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are the sweetest chapter of my life 📖",
    },
    {
      no:46,
      title:"Unn Paarvaiyil",
      artist: "Tamil Song",
      image: photo10,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Your glance is enough to steal my heart 💘",
    },
    {
      no:47,
      title:"Sandalee",
      artist: "Tamil Song",
      image: photo11,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Walking through life with you is my dream 🚶‍♂️❤️🚶‍♀️",
    },
    {
      no:48,
      title:"Oxygen",
      artist: "Tamil Song",
      image: photo9,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are as important to me as oxygen itself 💞",
    },
    {
      no:49,
      title:"Kaadhal Neethana",
      artist: "Tamil Song",
      image: photo5,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are the definition of love for me ❤️",
    },
    {
      no:50,
      title:"Thamarai Poovukkum",
      artist: "Tamil Song",
      image: photo2,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Our love blooms beautifully every day 🌸",
    },
    {
      no:51,
      title:"Nee Kattum",
      artist: "Tamil Song",
      image: photo5,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "You are my safe place and my peace 🏡",
    },
    {
      no:52,
      title:"Kadhal Kaditham",
      artist: "Tamil Song",
      image: photo9,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Every love letter reminds me of you 💌",
    },
    {
      no:53,
      title:"Kaatrae En Vaasal",
      artist: "Tamil Song",
      image: photo6,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Your memories enter my heart like a gentle breeze 🍃",
    },
    {
      no:54,
      title:"Vetti Veru Vaasam",
      artist: "Tamil Song",
      image: photo11,
      audio: "/music/Ilam Vayasu Ponna.mp3",
      message: "Your love stays with me wherever I go ❤️",
    },
    {
      no:55,
      title:"our favourite song",
      artist: "Tamil Song",
      image: photo12,
      audio: "/music/Yeya-En-Kottikkaaraa.mp3",
      message: "Every time i hear this song i imagine our life like that song 💕🫂 Happy Birthday too you soo much da Chello 😘",
    },
     
  ];

  const currentSong =
    songs[Math.abs(dayNumber) % songs.length];

  const isBirthday = today >= birthday;

  return (
    <div className="music-page">
      <button
        className="music-back"
        onClick={() => navigate("/daily-update")}
      >
        ← Back
      </button>

      <div className="song-card">
        <img
          src={currentSong.image}
          alt={currentSong.title}
        />

        <h1>{currentSong.title}</h1>

        <h3>{currentSong.artist}</h3>

        <p>{currentSong.message}</p>

        {isBirthday && (
          <h2>
            🎂 Happy Birthday My Love ❤️
          </h2>
        )}

        <audio
          ref={audioRef}
          src={currentSong.audio}
          controls
        />

      </div>
    </div>
  );
}

export default Music;