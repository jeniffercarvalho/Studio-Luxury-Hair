"use client";

import { useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";

export function DailyTimeFields() {
  const [rows, setRows] = useState([0]);
  const nextId = useRef(1);
  const focusRow = useRef<number | null>(null);

  function addRow() {
    const id = nextId.current++;
    focusRow.current = id;
    setRows((current) => [...current, id]);
  }

  return (
    <fieldset className="salon-time-fields" aria-describedby="times-help">
      <legend>Horários do dia</legend>
      {rows.map((id, index) => (
        <div className="salon-time-row" key={id}>
          <input
            aria-label={`Horário ${index + 1}`}
            name="times"
            type="time"
            required
            ref={(input) => {
              if (input && focusRow.current === id) {
                focusRow.current = null;
                input.focus();
              }
            }}
          />
          {rows.length > 1 && (
            <button
              className="agenda-outline salon-time-icon"
              type="button"
              aria-label={`Remover horário ${index + 1}`}
              onClick={() => setRows((current) => current.filter((row) => row !== id))}
            >
              <Minus size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      ))}
      <button
        className="agenda-outline salon-add-time"
        type="button"
        onClick={addRow}
        disabled={rows.length >= 96}
      >
        <Plus size={18} aria-hidden="true" /> Adicionar horário
      </button>
    </fieldset>
  );
}
