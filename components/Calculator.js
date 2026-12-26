import { useState } from "react";
import { solve } from "../lib/data.mjs";
export default function Calculator({ tool: t }) {
  const sample = t.inputs.map((x) => x.value);
  const [values, set] = useState(sample),
    [out, result] = useState(null),
    [error, fail] = useState(""),
    [us, unit] = useState(false);
  function update(v) {
    set(v);
    result(null);
    fail("");
  }
  const imperial = [
    { label: "Feet", value: "5" },
    { label: "Inches", value: "8" },
    { label: "Weight (lb)", value: "160" },
  ];
  function run(e) {
    e.preventDefault();
    try {
      let v = values;
      if (us) {
        let [f, i, w] = values.map(Number);
        if (
          !Number.isInteger(f) ||
          f < 1 ||
          i < 0 ||
          i >= 12 ||
          values.some((x) => !x.trim())
        )
          throw Error("Use whole feet and inches from 0 to below 12.");
        v = [(f * 12 + i) * 2.54, w * 0.45359237];
      }
      result(solve(t, v));
      fail("");
    } catch (e) {
      fail(e.message);
      result(null);
    }
  }
  return (
    <form onSubmit={run} className="calc">
      <div className="row">
        <h2>{t.id === "bmi" ? "Adult BMI" : "Your inputs"}</h2>
        {t.id === "bmi" && (
          <div className="toggle">
            {["Metric", "US"].map((x, i) => (
              <button
                type="button"
                key={x}
                aria-pressed={us === !!i}
                onClick={() => {
                  unit(!!i);
                  update((i ? imperial : t.inputs).map((x) => x.value));
                }}
              >
                {x}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="fields">
        {(us ? imperial : t.inputs).map(({ label, value }, i) => {
          const p = {
            value: values[i] ?? "",
            required: true,
            onChange: (e) =>
              update(values.map((x, j) => (i === j ? e.target.value : x))),
          };
          return (
            <label key={label}>
              {label}
              {value === "Male" ? (
                <select {...p}>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              ) : (
                <input
                  {...p}
                  type={value.includes(":") ? "time" : "number"}
                  step={value.includes(":") ? 60 : "any"}
                />
              )}
            </label>
          );
        })}
      </div>
      <div className="row">
        <button className="primary">
          Calculate <span>→</span>
        </button>
        <button
          type="button"
          onClick={() =>
            update(
              (us ? imperial : t.inputs).map((x) =>
                x.value === "Male" ? "Male" : "",
              ),
            )
          }
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => update((us ? imperial : t.inputs).map((x) => x.value))}
        >
          Example
        </button>
      </div>
      <div aria-live="polite">
        {error && <p role="alert">{error}</p>}
        {out && (
          <div className="result">
            <strong>{out[0]}</strong> {out[1]}
            <div>{out[2]}</div>
            {t.id === "bmi" && (
              <small>
                Adult screening only. Categories use the unrounded BMI.
              </small>
            )}
          </div>
        )}
      </div>
      <small>
        Sample inputs are editable. Calculations stay on this device.
      </small>
    </form>
  );
}
