import "../styles/LoveLetter.css";

import {
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

const LoveLetter = () => {

  const navigate = useNavigate();

  const [openLetter,setOpenLetter] =
    useState(false);

  /* BIRTHDAY */

const birthday =
  new Date("2026-08-06");

const today = new Date();

today.setHours(0,0,0,0);

const isBirthday =
  today >= birthday;

/* START DATE */

const startDate =
  new Date("2026-06-9");

const start =
  new Date(startDate);

start.setHours(0,0,0,0);

const dayNumber =
  Math.floor(
    (
      today - start
    ) /
    (1000 * 60 * 60 * 24)
  );

  const safeDay =
    Math.max(0,dayNumber);
const letters = [

`Every day with you feels like the most beautiful 
dream. Your smile gives peace to my heart and 
happiness to my soul. I never knew love could 
feel this warm until you came into my life ❤️`,

`You are the first person I think about every 
morning and the last person on my mind before 
I sleep. Loving you became the sweetest part of my 
life ✨`,

`No matter how difficult my day becomes, one 
message from you can instantly make everything 
feel better. You are truly my comfort person ❤️`,

`Your voice feels like home to me. Whenever 
I hear you speak, my heart becomes calm and 
peaceful in the most beautiful way 🌸`,

`Thank you for staying beside me even during my 
worst moments. Your love gave me strength when I
 needed it most ❤️`,

`I still get butterflies whenever I see your smile. 
Even after all this time, my heart still reacts to 
you the same way ✨`,

`You make ordinary moments feel magical. Even 
simple conversations with you become memories I
 never want to forget 💖`,

`I love the way you care for me without even 
realizing it. Your little efforts mean more to
 me than you will ever know ❤️`,

`Whenever life feels heavy, you somehow make 
everything feel lighter. Your love became my 
safest place 🌙`,

`Being loved by you is one of the greatest 
blessings in my life. I genuinely feel lucky 
every single day ❤️`,

`Sometimes I look at you and wonder how someone 
so special became part of my life. You are truly 
my favorite person ✨`,

`You make my heart feel understood in ways words 
cannot explain. Thank you for always listening to
 me 💕`,

`Your hugs feel warmer than anything else in this 
world. In your arms, I feel completely safe ❤️`,

`I love every little thing about you — your smile, 
your laugh, your sleepy voice, and even your silly 
habits 🌸`,

`Even silence feels beautiful when I am with you.
 Your presence alone is enough to make me happy ❤️`,

`You became the peace I never knew my heart needed. 
Loving you feels natural and comforting ✨`,

`Thank you for loving me patiently, even when 
I become difficult sometimes. Your love means 
everything to me 💖`,

`Every memory with you became precious to my heart.
 I replay our moments in my mind whenever 
 I miss you ❤️`,

`I never want to lose the connection we share. 
You became one of the most important parts of my
 life 🌙`,

`Whenever I see your happiness, my heart 
automatically becomes happy too. Your smile
 is contagious ❤️`,

`I feel proud to call you mine. You are honestly
 one of the best things that ever happened to me ✨`,

`You understand my silence better than most 
people understand my words. That makes you 
truly special 💕`,

`Life became softer and brighter after you 
entered it. Your love changed my world b
eautifully ❤️`,

`No matter how stressful life becomes, 
talking to you always makes my heart feel 
calm again 🌸`,

`I love the way you make me laugh even 
during sad moments. You always know how to 
heal my mood ❤️`,

`You are not just my boyfriend, you are 
my peace, my comfort, and my emotional home ✨`,

`Every day I spend with you becomes another 
beautiful memory added to my heart 💖`,

`Your love gave me confidence and strength 
in moments where I felt weak. Thank you for 
always supporting me ❤️`,

`Sometimes I wish I could pause time whenever 
we are together because those moments feel too
 beautiful 🌙`,

`I still smile randomly whenever I remember our 
conversations. You truly became my happiness ❤️`,

`You make my world feel colorful and alive. 
Life became much more meaningful because of you ✨`,

`Even after difficult arguments, my heart still
 chooses you every single time. That is how deeply
  I love you 💕`,

`Your existence itself feels like a blessing 
in my life. I thank destiny every day for bringing
 you to me ❤️`,

`I feel comfortable being completely myself 
around you. That is one of the most beautiful 
feelings 🌸`,

`Your love feels warm, peaceful, and genuine. 
It became my favorite feeling in this world ❤️`,

`I love how naturally you became part of my 
daily life and my future dreams ✨`,

`Every second spent with you feels valuable to me.
 Time becomes special whenever you are around 💖`,

`You became my favorite notification, favorite
 call, and favorite person all at once ❤️`,

`Thank you for making me feel loved in ways I 
never experienced before 🌙`,

`Your kindness and care make me fall for you
 more and more every day ❤️`,

`I love imagining our future together because 
every dream feels beautiful when you are part 
of it ✨`,

`You became the person I want beside me during 
both my happiest and hardest moments 💕`,

`The way you care for me makes my heart melt 
every single time. You are truly special ❤️`,

`No matter where life takes us, I hope we always
 stay together like this 🌸`,

`Your smile can brighten even my darkest days. 
That is how powerful your presence is ❤️`,

`I love our late-night talks, random laughs, 
and every tiny moment we share together ✨`,

`Even when we are apart, my heart still feels 
connected to you all the time 💖`,

`You became my favorite habit, my comfort zone,
 and my daily happiness ❤️`,

`Sometimes I wish you could see yourself through 
my eyes, so you would understand how amazing you 
truly are 🌙`,

`Your love healed parts of me that I never spoke 
about. Thank you for loving me gently ❤️`,

`Every time I pray, I silently thank life for 
giving me someone as caring as you ✨`,

`I never believed in forever until I met you. 
Now forever feels possible 💕`,

`You are the calmness my heart searched for 
during difficult days ❤️`,

`I genuinely cannot imagine my life without you 
anymore. You became part of my soul 🌸`,

`You make even the simplest days feel unforgettable. 
That is the magic of your love ❤️`,

`No matter what happens in life, I promise my 
heart will always choose you ✨`,

`Thank you for being my safe place, my happiness,    
and my forever comfort 💖`,

`My love, 
After all these days, all these memories, 
and every little moment we shared together,
 one truth in my heart never changed — I
  love you more deeply every single day. 
  You became the most beautiful part of my 
  life without even realizing it. Your smile 
  became my comfort, your voice became my peace, 
  and your love became the safest place my heart
  has ever known. Thank you for staying beside me
  through my happy moments, difficult days, 
  overthinking nights, random mood swings, 
  and every imperfect version of me. You never 
  stopped loving me, supporting me, and making me
  feel special. That is something I will forever
  be grateful for. I genuinely cannot imagine my 
  life without you anymore because you became 
  part of my happiness, my dreams, and my future.
  No matter where life takes us, my heart will
  always choose you first. Happy Birthday to
  the most precious person in my world ❤️ I
  hope your life is filled with endless happiness, 
  success, peace, laughter, and love because you 
  truly deserve everything beautiful in this world. 
  Forever yours, Many more happy birthday too 
  you my hubby  ❤️🎂✨`,

];

  const currentLetter =

    isBirthday

    ? letters[57]

   : letters[
    safeDay % letters.length
  ];
  return (

    <div className="love-page">

      {/* Background Glow */}

      <div className="love-glow"></div>

      {/* Floating Hearts */}

      <div className="floating-love">

        <span>❤️</span>
        <span>💖</span>
        <span>✨</span>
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

      {/* CLOSED ENVELOPE */}

      {

        !openLetter ? (

          <div className="closed-letter">

            <div className="heart-btn">

              <button
                onClick={() =>
                  setOpenLetter(true)
                }
              >

                ❤️

              </button>

            </div>

            <h2>

              Today's Love Letter 💌

            </h2>

            <p>

              Tap the heart
              to open my letter ❤️

            </p>

          </div>

        ) : (

          /* OPEN LETTER */

          <div className="open-letter">

            <div className="paper">

              <h1>

                To My Favorite Person ❤️

              </h1>

              <p>

                {currentLetter}

              </p>

              <span>

                Forever Yours ✨

              </span>

            </div>

          </div>

        )

      }

    </div>

  );
};

export default LoveLetter;