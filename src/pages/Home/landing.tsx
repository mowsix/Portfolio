import React from "react";
import { GridScan } from "../../components/GridScan";
import NameLogo from "../../components/Name/NameLogo";

//import { useNavigate } from 'react-router-dom';

const Landing: React.FC = () => {
  //const navigate = useNavigate();

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          width: "100vw",
          height: "100vh",
        }}
      >
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#392e4e"
          lineJitter={0.1}
          gridScale={0.1}
          scanColor="#FF9FFC"
          scanOpacity={0.4}
          scanGlow={0.5}
          enablePost
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>

      <div
        style={{
          position: "fixed",   // o "absolute" si ya tienes un padre relativo
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          display: "flex",
          justifyContent: "center",  // centra horizontal
          alignItems: "center",      // centra vertical ← esto faltaba
          zIndex: 1,
        }}        // respira en pantallas pequeñas
      >
        <div className="neon-logo">
          <NameLogo
            style={{
              width: "min(520px, 90vw)",  // ← la clave del responsive
              height: "=min(200px, 30vh)", // ajusta la altura proporcionalmente
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Landing;
