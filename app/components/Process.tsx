"use client";

import { useState } from "react";
import { PROCESS } from "../content";

export function Process() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="process-panels">
      {PROCESS.map((step, index) => (
        <article key={step.title} className={open === index ? "process-panel expanded" : "process-panel"}>
          <h3>
            <button
              type="button"
              id={`step-${index}`}
              aria-expanded={open === index}
              aria-controls={`step-body-${index}`}
              onClick={() => setOpen(open === index ? null : index)}
            >
              <span className="step-number">0{index + 1}</span>
              <span>{step.title}</span>
              <span className="step-toggle" aria-hidden="true">
                {open === index ? "−" : "+"}
              </span>
            </button>
          </h3>
          <div
            className="step-body"
            id={`step-body-${index}`}
            role="region"
            aria-labelledby={`step-${index}`}
            hidden={open !== index}
          >
            <h4>{step.question}</h4>
            <p>{step.text}</p>
            <div className="step-output">{step.output}</div>
          </div>
        </article>
      ))}
    </div>
  );
}
