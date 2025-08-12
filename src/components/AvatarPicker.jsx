import { useState } from "react";
import Avatar from "boring-avatars";

const presets = [
  {
    name: "Pine",
    colors: ["#0A3A2A", "#0B6E4F", "#8B9B6B", "#FFF8E6", "#F6C324"],
  },
  {
    name: "Sand",
    colors: ["#F3E6C6", "#D4B483", "#0B6E4F", "#8B9B6B", "#0A3A2A"],
  },
  {
    name: "Mint",
    colors: ["#CFE7D1", "#0B6E4F", "#0A3A2A", "#8B9B6B", "#FFF8E6"],
  },
];

export default function AvatarPicker({ value, onChange }) {
  const [name, setName] = useState(value || "player");

  return (
    <div className="glass p-4 rounded-2xl">
      <div className="flex items-center gap-4">
        <div className="rounded-2xl p-3 bg-white/80 border border-black/10">
          <Avatar
            size={72}
            name={name}
            variant="beam"
            colors={presets[0].colors}
          />
        </div>
        <div className="flex-1">
          <label className="text-sm font-medium">Your handle</label>
          <input
            className="mt-1 w-full rounded-lg border px-3 py-2"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              onChange?.(e.target.value);
            }}
            placeholder="whitetee_23"
          />
          <div className="mt-3 flex gap-2">
            {presets.map((p, i) => (
              <button
                key={p.name}
                onClick={() => onChange?.(name)}
                className="pill"
                title={p.name}
              >
                <Avatar
                  size={18}
                  name={name}
                  variant="beam"
                  colors={p.colors}
                />
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
