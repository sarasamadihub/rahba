"use client";

import { useTransition } from "react";
import clsx from "clsx";
import { updateStatus } from "./actions";
import { statusLabels, statusStyles } from "./status";

type Status = keyof typeof statusLabels;

/** Changes a registration's follow-up status as soon as another value is picked. */
export function StatusSelect({ id, status }: { id: string; status: Status }) {
  const [pending, start] = useTransition();
  return (
    <select
      aria-label="Status"
      defaultValue={status}
      disabled={pending}
      onChange={(e) => {
        const fd = new FormData();
        fd.set("id", id);
        fd.set("status", e.target.value);
        start(() => updateStatus(fd));
      }}
      className={clsx(
        "h-8 cursor-pointer rounded-full px-3 text-[12.5px] font-medium ring-1 outline-none transition disabled:opacity-50",
        statusStyles[status],
      )}
    >
      {(Object.keys(statusLabels) as Status[]).map((s) => (
        <option key={s} value={s}>
          {statusLabels[s]}
        </option>
      ))}
    </select>
  );
}
