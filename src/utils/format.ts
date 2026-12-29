export function generateInquiryId(): string {
  const num = Math.floor(1100 + Math.random() * 8800);
  return `RFQ-${num}`;
}

export function formatShortDate(isoOrDate: string): string {
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
