export function normalizeIndianPhoneInput(value: string) {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return { value: digits.slice(2), invalidLength: false };
  }
  return { value: digits.slice(0, 10), invalidLength: digits.length > 10 };
}

export function isValidIndianMobile(value: string, invalidLength = false) {
  return !invalidLength && /^[6-9]\d{9}$/.test(value);
}
