/**
 * Formats a number into Indian Rupee currency format (e.g. ₹1,25,000)
 */
export function formatINR(amount: number, compact: boolean = false): string {
  if (isNaN(amount) || amount === null || amount === undefined) {
    return '₹0';
  }

  if (compact) {
    const abs = Math.abs(amount);
    if (abs >= 10000000) {
      return `${amount < 0 ? '-' : ''}₹${(abs / 10000000).toFixed(2)} Cr`;
    }
    if (abs >= 100000) {
      return `${amount < 0 ? '-' : ''}₹${(abs / 100000).toFixed(2)} L`;
    }
    if (abs >= 1000) {
      return `${amount < 0 ? '-' : ''}₹${(abs / 1000).toFixed(1)} K`;
    }
  }

  // Standard Indian comma separator
  const isNegative = amount < 0;
  const absAmount = Math.abs(Math.round(amount));
  const amountStr = absAmount.toString();

  let lastThree = amountStr.substring(amountStr.length - 3);
  const otherNumbers = amountStr.substring(0, amountStr.length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;

  return `${isNegative ? '-' : ''}₹${formatted}`;
}

export function formatPercentage(val: number, includeSign: boolean = false): string {
  if (isNaN(val)) return '0%';
  const sign = includeSign && val > 0 ? '+' : '';
  return `${sign}${val.toFixed(1)}%`;
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateString;
  }
}
