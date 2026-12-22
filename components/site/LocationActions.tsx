"use client";

import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import type { Transport } from "@/components/site/locations";

const ACTION =
  "inline-flex items-center gap-1 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary hover:underline";

export function LocationActions({ maps, transport }: { maps: string; transport?: Transport }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-x-8 gap-y-3">
        <a href={maps} target="_blank" rel="noreferrer" className={ACTION}>
          Ver no mapa
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        {transport && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
            className={`${ACTION} cursor-pointer`}
          >
            Como chegar
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {transport && (
        <p id={panelId} hidden={!open} className="mt-4 text-sm text-muted-foreground">
          {transport.details}
          {transport.timetable && (
            <>
              {" "}
              <a
                href={transport.timetable}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap text-primary underline underline-offset-2 hover:no-underline"
              >
                Ver horários
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(abre o PDF oficial num novo separador)</span>
              </a>
            </>
          )}
        </p>
      )}
    </div>
  );
}
