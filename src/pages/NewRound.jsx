import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NewRound() {
  const [course, setCourse] = useState("");
  const [holes, setHoles] = useState(18);
  const [tee, setTee] = useState("Championship");
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-club-green">Start a round</h1>

      <div className="glass p-6 rounded-2xl">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="block">
            <div className="text-sm font-medium mb-1">Course</div>
            <input
              className="w-full rounded-lg border px-3 py-2"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Augusta National"
            />
          </label>

          <div>
            <div className="text-sm font-medium mb-1">Holes</div>
            <div className="flex gap-2">
              {[9, 18].map((n) => (
                <button
                  key={n}
                  onClick={() => setHoles(n)}
                  className={`pill ${
                    holes === n ? "ring-2 ring-[color:var(--ring)]" : ""
                  }`}
                  style={{ "--ring": "#C7F36A" }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-medium mb-1">Tee</div>
            <div className="flex gap-2 flex-wrap">
              {["Championship", "Back", "Middle", "Front"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTee(t)}
                  className={`pill ${
                    tee === t ? "bg-club-green text-white" : ""
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between items-center">
          <div className="text-sm text-black/60">
            {course || "Unnamed course"} • {holes} holes • {tee}
          </div>
          <button
            className="btn-primary rounded-full px-6 py-3"
            onClick={() => navigate(`/round/play/${crypto.randomUUID()}`)}
          >
            Start Game →
          </button>
        </div>
      </div>
    </div>
  );
}
