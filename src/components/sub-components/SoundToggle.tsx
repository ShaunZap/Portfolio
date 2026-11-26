import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "./sound-context";

const SoundToggle = () => {
  const { enabled, toggle } = useSound();

  return (
    <button
      type="button"
      className="header-icon-button"
      onClick={toggle}
      aria-label="Interface sounds"
      aria-pressed={enabled}
      title={enabled ? "Turn interface sounds off" : "Turn interface sounds on"}
    >
      {enabled ? (
        <Volume2 size={20} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <VolumeX size={20} strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
};

export default SoundToggle;
