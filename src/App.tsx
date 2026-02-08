import { useState, useRef, useEffect } from "react";
import finalImg from "./assets/meandyou.jpg";


function App() {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 40, y: 0 });
  const boxRef = useRef<HTMLDivElement>(null);

  const moveNo = () => {
    const box = boxRef.current;
    if (!box) return;

    const boxRect = box.getBoundingClientRect();
    const btnWidth = 90;
    const btnHeight = 40;

    const rangeX = (boxRect.width - btnWidth) / 1.2;
    const rangeY = (boxRect.height - btnHeight) / 1.5;

    const x = Math.random() * rangeX * 2 - rangeX;
    const y = Math.random() * rangeY * 2 - rangeY;

    requestAnimationFrame(() => {
      boxRef.current?.classList.add("shake");
      setTimeout(() => boxRef.current?.classList.remove("shake"), 150);
    });

    setNoPos({ x, y });
  };

  const spawnHearts = () => {
    for (let i = 0; i < 20; i++) {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.textContent = "❤️";
      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.animationDuration = 2 + Math.random() * 2 + "s";

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 4000);
    }
  };

  const spawnConfetti = () => {
    const colors = ["#ff4d6d", "#ffd6e0", "#ffc8dd", "#cdb4db", "#a2d2ff"];

    for (let i = 0; i < 40; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * window.innerWidth + "px";
      confetti.style.background =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDuration = 2 + Math.random() * 2 + "s";

      document.body.appendChild(confetti);

      setTimeout(() => confetti.remove(), 4000);
    }
  };

  const spawnSparkles = () => {
    for (let i = 0; i < 15; i++) {
      const s = document.createElement("div");
      s.className = "sparkle";
      s.textContent = "✨";
      s.style.left = Math.random() * window.innerWidth + "px";
      s.style.animationDuration = 2 + Math.random() * 2 + "s";

      document.body.appendChild(s);
      setTimeout(() => s.remove(), 4000);
    }
  };

  useEffect(() => {
    if (!accepted) {
      const interval = setInterval(spawnSparkles, 1500);
      return () => clearInterval(interval);
    }
  }, [accepted]);


  if (accepted) {
    return (
      <div style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        background: "linear-gradient(135deg, #fbc2eb, #a6c1ee)"
      }}>
        <h1>Sabía que dirías que sí!</h1>

        <p style={{ maxWidth: 320, fontSize: "25px", marginTop: "10px" }}>
          Gracias por confirmar 😽
          Espero verte pronto, Andrea Fuentes! 😽
        </p>

        <img
          src={finalImg}
          alt="final"
          className="fade-zoom"
          style={{
            marginTop: "20px",
            maxWidth: "80%",
            maxHeight: "40vh",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
          }}
        />

      </div>
    );
  }


  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial",
      textAlign: "center",
      background: "linear-gradient(135deg, #FEEAC9, #FEEAC9, #FDACAC, #FD7979)"
    }}
    >
      <h1 style={{ fontSize: "3rem", margin: "0", marginBottom: "20px", }}>Andreita linda 😽</h1>
      <h1 style={{ fontSize: "3rem", margin: "0", marginBottom: "20px", }}>¿Quieres ser mi</h1>
      <h1 style={{ fontSize: "3rem", margin: "0", marginBottom: "20px", color: "#CD2C58" }}>San Valentín</h1>
      <h1 style={{ fontSize: "3rem", margin: "0", marginBottom: "20px", }}>?</h1>

      <div
        ref={boxRef}
        style={{
          marginTop: "40px",
          position: "relative",
          width: "300px",
          height: "150px",
          // border: "2px dashed #ddd",
          borderRadius: "10px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <button
          className="pulse"
          onClick={() => {
            spawnHearts();
            spawnConfetti();
            setAccepted(true);
          }}

          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-120%, -50%)",
            padding: "18px 36px",
            fontSize: "20px",
            borderRadius: "999px",
            border: "none",
            background: "#CD2C58",
            color: "white",
            cursor: "pointer",
            transition: "transform 0.2s ease, box-shadow 0.15s",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }}
        >
          Sí
        </button>


        <button
          onMouseEnter={moveNo}
          onClick={moveNo}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(calc(-50% + ${noPos.x}px), calc(-50% + ${noPos.y}px))`,
            padding: "18px 36px",
            fontSize: "20px",
            borderRadius: "999px",
            border: "none",
            background: "#ef4444",
            color: "white",
            cursor: "pointer",
            transition: "transform 0.25s ease-in-out, box-shadow 0.15s",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }}
        >
          No
        </button>


      </div>
    </div>
  );
}

export default App;
