import { useState } from "react";
import type { PayTable } from "../types";
import { Field, inputClass, Section, Stat } from "../components/ui";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const hours = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

export function ExtraValueCalculator({ payTables }: { payTables: PayTable[] }) {
  const [targetText, setTargetText] = useState("2000");
  const [selectedGrade, setSelectedGrade] = useState(payTables[0]?.graduacao ?? "");
  const target = Math.max(0, Number(targetText.replace(",", ".")) || 0);
  const selectedPayTable = payTables.find((row) => row.graduacao === selectedGrade) ?? payTables[0];
  const normalHours = selectedPayTable?.valorHoraExtraNormal ? target / selectedPayTable.valorHoraExtraNormal : 0;
  const majoradaHours = selectedPayTable?.valorHoraExtraMajorado ? target / selectedPayTable.valorHoraExtraMajorado : 0;

  return (
    <div className="grid gap-4">
      <Section title="Conversor de valor em horas extras">
        <div className="grid gap-4 md:grid-cols-2 md:items-end">
          <Field label="Valor que deseja atingir (R$)">
            <input className={inputClass} type="number" min="0" step="0.01" value={targetText} onChange={(event) => setTargetText(event.target.value)} />
          </Field>
          <Field label="Posto ou graduação">
            <select className={inputClass} value={selectedPayTable?.graduacao ?? ""} onChange={(event) => setSelectedGrade(event.target.value)}>
              {payTables.map((row) => <option key={row.id} value={row.graduacao}>{row.graduacao}</option>)}
            </select>
          </Field>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Stat label="Horas extras normais" value={`${hours.format(normalHours)}h`} tone="good" />
          <Stat label="Horas extras majoradas" value={`${hours.format(majoradaHours)}h`} tone="good" />
        </div>
      </Section>
      <p className="text-xs text-slate-500">Valor de referência: {currency.format(target)}. As horas podem ser fracionadas e são exibidas com até duas casas decimais.</p>
    </div>
  );
}
