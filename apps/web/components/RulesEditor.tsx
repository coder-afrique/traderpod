"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateRuleSet } from "@/lib/api";
import type { RuleSet } from "@/lib/types";

const rulesSchema = z.object({
  maxTradesPerDay: z.number().int().min(1),
  maxRiskPerTradePct: z.number().min(0.1),
  maxTotalExposurePct: z.number().min(0.1),
  maxOpenPositions: z.number().int().min(1)
});

export default function RulesEditor({ data }: { data?: RuleSet }) {
  const queryClient = useQueryClient();
  const form = useForm<RuleSet>({
    resolver: zodResolver(rulesSchema),
    defaultValues: data ?? {
      maxTradesPerDay: 3,
      maxRiskPerTradePct: 2,
      maxTotalExposurePct: 5,
      maxOpenPositions: 3
    }
  });

  useEffect(() => {
    if (data) form.reset(data);
  }, [data, form]);

  const mutation = useMutation({
    mutationFn: updateRuleSet,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["rules"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    }
  });

  return (
    <form
      className="surface-card mt-3 grid grid-cols-2 gap-2 rounded-card p-4"
      onSubmit={form.handleSubmit((v) => mutation.mutate(v))}
    >
      <label className="text-sm text-textMuted">
        Max trades/day
        <input
          className="ui-field mt-1 w-full rounded-lg px-2 py-2 text-base"
          type="number"
          {...form.register("maxTradesPerDay", { valueAsNumber: true })}
        />
      </label>
      <label className="text-sm text-textMuted">
        Risk/trade %
        <input
          className="ui-field mt-1 w-full rounded-lg px-2 py-2 text-base"
          type="number"
          step="0.1"
          {...form.register("maxRiskPerTradePct", { valueAsNumber: true })}
        />
      </label>
      <label className="text-sm text-textMuted">
        Total exposure %
        <input
          className="ui-field mt-1 w-full rounded-lg px-2 py-2 text-base"
          type="number"
          step="0.1"
          {...form.register("maxTotalExposurePct", { valueAsNumber: true })}
        />
      </label>
      <label className="text-sm text-textMuted">
        Max open positions
        <input
          className="ui-field mt-1 w-full rounded-lg px-2 py-2 text-base"
          type="number"
          {...form.register("maxOpenPositions", { valueAsNumber: true })}
        />
      </label>
      <button type="submit" className="col-span-2 rounded-lg bg-accentCyan px-4 py-2 font-semibold text-base text-[#04131f]">
        {mutation.isPending ? "Saving..." : "Save Rules"}
      </button>
    </form>
  );
}
