import { useState } from "react";
import type { PayTable } from "../types";
import { Field, inputClass, Section, Stat } from "../components/ui";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const hours = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });

export function ExtraValueCalculator({ payTables }: { payTables: PayTable[] }) {
  const [targetText, setTargetText] = useState("2000");
  const [selectedGrade, setSelectedGrade] = useState(payTables[0]?.graduacao ?? "");
  const [hourCountText, setHourCountText] = useState("24");
  const [estimateGrade, setEstimateGrade] = useState(payTables[0]?.graduacao ?? "");
  const [estimateType, setEstimateType] = useState<"normal" | "majorada">("normal");
  const target = Math.max(0, Number(targetText.replace(",", ".")) || 0);
  const hourCount = Math.max(0, Number(hourCountText.replace(",", ".")) || 0);
  const selectedPayTable = payTables.find((row) => row.graduacao === selectedGrade) ?? payTables[0];
  const estimatePayTable = payTables.find((row) => row.graduacao === estimateGrade) ?? payTables[0];
  const normalHours = selectedPayTable?.valorHoraExtraNormal ? target / selectedPayTable.valorHoraExtraNormal : 0;
  const majoradaHours = selectedPayTable?.valorHoraExtraMajorado ? target / selectedPayTable.valorHoraExtraMajorado : 0;
  const hourlyValue = estimatePayTable
    ? estimateType === "normal" ? estimatePayTable.valorHoraExtraNormal : estimatePayTable.valorHoraExtraMajorado
    : 0;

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

      <Section title="Prever valor por quantidade de horas">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Quantidade de horas">
            <input className={inputClass} type="number" min="0" step="0.01" value={hourCountText} onChange={(event) => setHourCountText(event.target.value)} />
          </Field>
          <Field label="Posto ou graduação">
            <select className={inputClass} value={estimatePayTable?.graduacao ?? ""} onChange={(event) => setEstimateGrade(event.target.value)}>
              {payTables.map((row) => <option key={row.id} value={row.graduacao}>{row.graduacao}</option>)}
            </select>
          </Field>
          <Field label="Tipo de extra">
            <select className={inputClass} value={estimateType} onChange={(event) => setEstimateType(event.target.value as "normal" | "majorada")}>
              <option value="normal">Normal</option>
              <option value="majorada">Majorada</option>
            </select>
          </Field>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Stat label="Valor por hora" value={currency.format(hourlyValue)} />
          <Stat label="Valor total previsto" value={currency.format(hourCount * hourlyValue)} tone="good" />
        </div>
        <p className="mt-3 text-xs text-slate-500">O total é calculado pela quantidade de horas multiplicada pelo valor por hora da graduação e do tipo de extra selecionados.</p>
      </Section>
    </div>
  );
}
