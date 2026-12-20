export interface CreditInput {
  amount: number;
  years: number;
  /** Taux annuel en %, hors assurance. */
  rate: number;
  /** Assurance en % par an, sur le montant emprunté au départ. */
  insuranceRate: number;
}

export interface CreditYear {
  capital: number;
  interest: number;
  insurance: number;
}

/** Crédit à mensualité constante. */
export function computeCredit({ amount, years, rate, insuranceRate }: CreditInput) {
  const months = years * 12;
  const monthlyRate = rate / 1200;
  const payment = monthlyRate
    ? (amount * monthlyRate) / (1 - (1 + monthlyRate) ** -months)
    : amount / months;
  const monthlyInsurance = (amount * insuranceRate) / 1200;

  return {
    monthlyPayment: payment + monthlyInsurance,
    interest: payment * months - amount,
    insurance: monthlyInsurance * months,
    schedule: buildSchedule({ amount, years, monthlyRate, payment, monthlyInsurance }),
  };
}

interface ScheduleInput {
  amount: number;
  years: number;
  monthlyRate: number;
  payment: number;
  monthlyInsurance: number;
}

/** Ce que contient chaque année de remboursement. */
function buildSchedule(input: ScheduleInput): CreditYear[] {
  let remaining = input.amount;
  return Array.from({ length: input.years }, () => {
    let interest = 0;
    for (let month = 0; month < 12; month++) {
      const monthInterest = remaining * input.monthlyRate;
      interest += monthInterest;
      remaining -= input.payment - monthInterest;
    }
    return {
      interest,
      capital: input.payment * 12 - interest,
      insurance: input.monthlyInsurance * 12,
    };
  });
}
