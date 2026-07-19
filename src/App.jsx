import { useState } from "react";
import HomeHeroStack from "./HomeHeroStack";
import Onboarding from "./screens/Onboarding";
import { tokens, FRAME_MAX_WIDTH } from "./theme";

export default function App() {
  const [booted, setBooted] = useState(false);
  const [autoOpenAddPlant, setAutoOpenAddPlant] = useState(false);

  if (!booted) {
    return (
      <div
        style={{
          background: tokens.color.background,
          height: "100vh",
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "100%", maxWidth: FRAME_MAX_WIDTH, height: "100%" }}>
          <Onboarding
            onFinish={(openAddPlant) => {
              setBooted(true);
              setAutoOpenAddPlant(openAddPlant);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <HomeHeroStack
      autoOpenAddPlant={autoOpenAddPlant}
      onAutoOpenConsumed={() => setAutoOpenAddPlant(false)}
    />
  );
}
