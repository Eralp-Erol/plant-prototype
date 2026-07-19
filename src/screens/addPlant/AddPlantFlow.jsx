import { useState } from "react";
import { tokens } from "../../theme";
import { ScreenFrame } from "../../shared/ScreenFrame";
import { TopBar, TextLink, PrimaryButton } from "../../shared/ui";
import MethodStep from "./MethodStep";
import ContextStep from "./ContextStep";
import ConfirmStep from "./ConfirmStep";
import { PLANTS } from "../../data/plants";

const STEP_METHOD = 0;
const STEP_CONTEXT = 1;
const STEP_CONFIRM = 2;

// Full multi-step "Add Plant" wizard, presented as a modal sheet from
// Home's + button (or straight out of onboarding for the very first plant).
export default function AddPlantFlow({ onClose, alreadyHasPlants = true }) {
  const [step, setStep] = useState(STEP_METHOD);
  const [selection, setSelection] = useState({ source: null, plantType: null });
  const [context, setContext] = useState({
    room: null,
    light: null,
    humidity: null,
    potSize: null,
    includeInWindows: true,
  });
  const [nickname, setNickname] = useState("");

  const plantLabel = selection.plantType ? selection.plantType.name : "your plant";
  const contextReady = !!(context.light && context.humidity && context.potSize);
  const confirmedPlant =
    selection.plantType ||
    PLANTS.find((p) => p.id === "chinese-money-plant") || { name: "New Plant", species: "General estimate", emoji: "🌱" };

  return (
    <ScreenFrame
      topBar={
        step === STEP_CONFIRM ? null : (
          <TopBar
            leading={step === STEP_CONTEXT ? "back" : null}
            title="Add Plant"
            onLeadingClick={() => setStep(STEP_METHOD)}
            trailing={<TextLink onClick={onClose}>Skip</TextLink>}
          />
        )
      }
      footer={
        step === STEP_METHOD ? (
          <PrimaryButton disabled={!selection.source} onClick={() => setStep(STEP_CONTEXT)}>
            Next
          </PrimaryButton>
        ) : step === STEP_CONTEXT ? (
          <PrimaryButton disabled={!contextReady} onClick={() => setStep(STEP_CONFIRM)}>
            Add Plant
          </PrimaryButton>
        ) : (
          <PrimaryButton onClick={onClose}>{alreadyHasPlants ? "Done" : "Allow notifications"}</PrimaryButton>
        )
      }
    >
      <div key={step} className="step-enter">
        {step === STEP_METHOD && (
          <>
            <div style={{ fontSize: 26, fontWeight: 800, color: tokens.color.textPrimary, letterSpacing: -0.3, marginBottom: tokens.spacing.md }}>
              Which plant is this?
            </div>
            <MethodStep selection={selection} setSelection={setSelection} />
          </>
        )}
        {step === STEP_CONTEXT && (
          <ContextStep plantLabel={plantLabel} context={context} setContext={setContext} />
        )}
        {step === STEP_CONFIRM && (
          <ConfirmStep plant={confirmedPlant} nickname={nickname} setNickname={setNickname} alreadyHasPlants={alreadyHasPlants} />
        )}
      </div>
    </ScreenFrame>
  );
}
