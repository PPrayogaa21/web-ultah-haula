import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ParticleBackground from "./components/shared/ParticleBackground";
import MusicController from "./components/shared/MusicController";

// Stages
import LoadingScreen from "./components/stages/LoadingScreen";
import IntroGift from "./components/stages/IntroGift";
import CountdownScene from "./components/stages/CountdownScene";
import BirthdayReveal from "./components/stages/BirthdayReveal";
import BirthdayCake from "./components/stages/BirthdayCake";
import InteractiveEnvelope from "./components/stages/InteractiveEnvelope";
import BirthdayLetter from "./components/stages/BirthdayLetter";
import MemoryGallery from "./components/stages/MemoryGallery";
import SpecialReasons from "./components/stages/SpecialReasons";
import HeartFinale from "./components/stages/HeartFinale";

type Stage = 
  | "loading" 
  | "intro" 
  | "countdown" 
  | "reveal" 
  | "cake" 
  | "envelope" 
  | "letter" 
  | "gallery" 
  | "reasons" 
  | "finale";

export default function App() {
  const [stage, setStage] = useState<Stage>("loading");
  const [playMusic, setPlayMusic] = useState(false);

  // Prevent fast clicking/scrolling
  const [isTransitioning, setIsTransitioning] = useState(false);

  const transitionTo = (nextStage: Stage, startMusic: boolean = false) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    
    if (startMusic && !playMusic) {
      setPlayMusic(true);
    }

    setStage(nextStage);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000); // 1 second cooldown
  };

  const renderStage = () => {
    switch (stage) {
      case "loading":
        return <LoadingScreen onComplete={() => transitionTo("intro")} />;
      case "intro":
        return <IntroGift onOpen={() => transitionTo("countdown", true)} />;
      case "countdown":
        return <CountdownScene onComplete={() => transitionTo("reveal")} />;
      case "reveal":
        return <BirthdayReveal onComplete={() => transitionTo("cake")} />;
      case "cake":
        return <BirthdayCake onComplete={() => transitionTo("envelope")} />;
      case "envelope":
        return <InteractiveEnvelope onOpen={() => transitionTo("letter")} />;
      case "letter":
        return <BirthdayLetter onComplete={() => transitionTo("gallery")} />;
      case "gallery":
        return <MemoryGallery onComplete={() => transitionTo("reasons")} />;
      case "reasons":
        return <SpecialReasons onComplete={() => transitionTo("finale")} />;
      case "finale":
        return <HeartFinale onRestart={() => transitionTo("intro")} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#050307] text-white overflow-hidden relative">
      <ParticleBackground />
      {stage !== "loading" && <MusicController playMusic={playMusic} />}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full h-full"
        >
          {renderStage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
