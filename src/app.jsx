import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";

import Dashboard from "./pages/Dashboard";

import Gallery from "./pages/Gallery";

import VoiceAssistant from "./components/VoiceAssistant";
import DailyUpdate from "./pages/DailyUpdate";
import LoveLetter from "./pages/LoveLetter";
import Surprise from "./pages/Surprise";
import Music from "./pages/Music";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/assistant"
          element={<VoiceAssistant />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/gallery"
          element={<Gallery />}
        />

        <Route
          path="/daily-update"
          element={<DailyUpdate />}
        />

        <Route
          path="/love-letter"
          element={<LoveLetter />}
        />

        <Route
          path="/surprise"
          element={<Surprise />}
        />

        <Route
          path="/music"
          element={<Music />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;