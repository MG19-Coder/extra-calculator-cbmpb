import { useState } from "react";
import type { PayTable } from "../types";
import { Field, inputClass, Section, Stat } from "../components/ui";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const hours = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

export function ExtraValueCalculator({ payTables }: { payTables: PayTable[] }) {
  const [targetText, setTargetText] = useState("2000");
  const target = Math.max(0, Number(targetText.replace(",", ".")) || 0);

  return (
    <div className="grid gap-4">
      <Section title="Conversor de valor em horas extras">
        <div className="grid gap-4 md:grid-cols-[minmax(220px,360px)_1fr] md:items-end">
          <Field label="Valor que deseja atingir (R$)">
            <input className={inputClass} type="number" min="0" step="0.01" value={targetText} onChange={(event) => setTargetText(event.target.value)} />
          </Field>
          <p className="pb-2 text-sm text-slate-600">Informe o valor desejado para ver quantas horas extras normais ou majoradas correspondem a ele em cada graduação.</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Stat label="Valor desejado" value={currency.format(target)} tone="good" />
          <Stat label="Conversão" value="Horas extras" />
        </div>
      </Section>

      <Section title="Horas necessárias por graduação">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-left text-xs uppercase text-slate-600">
                <th className="p-2">Graduação</th>
                <th className="p-2">Horas extras normais</th>
                <th className="p-2">Horas extras majoradas</th>
              </tr>
            </thead>
            <tbody>
              {payTables.map((row) => (
                <tr key={row.id} className="border-t border-slate-200">
                  <td className="p-2 font-semibold">{row.graduacao}</td>
                  <td className="p-2 font-semibold">{hours.format(row.valorHoraExtraNormal ? target / row.valorHoraExtraNormal : 0)}h</td>
                  <td className="p-2 font-semibold">{hours.format(row.valorHoraExtraMajorado ? target / row.valorHoraExtraMajorado : 0)}h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">As horas podem ser fracionadas e são exibidas com até duas casas decimais.</p>
      </Section>
    </div>
  );
}
