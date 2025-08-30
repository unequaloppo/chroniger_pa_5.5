import { useEffect, useRef, useState } from "react";
import "./App.css";

export default function App() {
  const [isOn, setIsOn] = useState(false);
  const [showCreature, setShowCreature] = useState(false);

  
  const sClick = useRef(null);
  const sOn = useRef(null);
  const sOff = useRef(null);
  const sCreature = useRef(null);

  const toggle = () => {
    setIsOn((prev) => !prev);
    sClick.current?.play().catch(() => {});
  };

  
  useEffect(() => {
    if (isOn) {
      sOn.current?.play().catch(() => {});
      // 30% chance to spawn creature for 5 seconds
      if (Math.random() < 0.3) {
        setShowCreature(true);
        sCreature.current?.play().catch(() => {});
        const t = setTimeout(() => setShowCreature(false), 5000);
        return () => clearTimeout(t);
      } else {
        setShowCreature(false);
      }
    } else {
      sOff.current?.play().catch(() => {});
      setShowCreature(false);
    }
  }, [isOn]);

  return (
    <main className={`room ${isOn ? "on" : "off"}`}>
     
      <audio ref={sClick} preload="auto" src="switch-click.mp3" />
      <audio ref={sOn} preload="auto" src="light-on.mp3" />
      <audio ref={sOff} preload="auto" src="light-off.mp3" />
      <audio ref={sCreature} preload="auto" src="creature.mp3" />

      
      <h1 className="title">The Light</h1>

      
      <button
        className="switch"
        aria-pressed={isOn}
        onClick={toggle}
        title="Toggle the light"
      >
        <span className="knob" />
        <span className="label">{isOn ? "ON" : "OFF"}</span>
      </button>

     
      <div className="lamp">
        <img src="lamp.png" alt="" aria-hidden="true" />
      </div>

      
      {showCreature && (
        <img
          className="creature"
          src="creature.png"
          alt="A silly creature appears!"
        />
      )}

      <p className="hint">
        Turn the lights on...and look out for that....thing. He's close..
      </p>
      <footer className="footer">
      <p>2025 Dallas Chroniger Development</p>
      </footer>

    </main>
  );
}
