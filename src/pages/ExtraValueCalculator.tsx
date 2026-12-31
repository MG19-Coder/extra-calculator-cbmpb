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
          <p className="pb-2 text-sm text-slate-600">Veja quantas horas e quantos eixos de 24h equivalem a esse valor em cada graduação. O cálculo usa o valor por hora normal ou majorada.</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Stat label="Valor desejado" value={currency.format(target)} tone="good" />
          <Stat label="Referência" value="24h por eixo" />
        </div>
      </Section>

      <Section title="Horas necessárias por graduação">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-left text-xs uppercase text-slate-600">
                <th className="p-2">Graduação</th>
                <th className="p-2">Normal/h</th>
                <th className="p-2">Normal 24h</th>
                <th className="p-2">Horas normais</th>
                <th className="p-2">Eixos normais</th>
                <th className="p-2">Majorada/h</th>
                <th className="p-2">Majorada 24h</th>
                <th className="p-2">Horas majoradas</th>
                <th className="p-2">Eixos majorados</th>
              </tr>
            </thead>
            <tbody>
              {payTables.map((row) => (
                <tr key={row.id} className="border-t border-slate-200">
                  <td className="p-2 font-semibold">{row.graduacao}</td>
                  <td className="p-2">{currency.format(row.valorHoraExtraNormal)}</td>
                  <td className="p-2">{currency.format(row.valorExtraNormal24h)}</td>
                  <td className="p-2 font-semibold">{hours.format(row.valorHoraExtraNormal ? target / row.valorHoraExtraNormal : 0)}h</td>
                  <td className="p-2">{hours.format(row.valorHoraExtraNormal ? target / row.valorHoraExtraNormal / 24 : 0)}</td>
                  <td className="p-2">{currency.format(row.valorHoraExtraMajorado)}</td>
                  <td className="p-2">{currency.format(row.valorExtraMajorado24h)}</td>
                  <td className="p-2 font-semibold">{hours.format(row.valorHoraExtraMajorado ? target / row.valorHoraExtraMajorado : 0)}h</td>
                  <td className="p-2">{hours.format(row.valorHoraExtraMajorado ? target / row.valorHoraExtraMajorado / 24 : 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">Horas fracionadas são exibidas com até duas casas decimais; o total pode variar alguns centavos quando arredondado para horas inteiras ou eixos completos.</p>
      </Section>
    </div>
  );
}
