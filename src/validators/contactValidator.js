export function validateName(name) {
  if (typeof name !== 'string') {
    return 'nome is required';
  }

  const words = name.trim().split(/\s+/);
  const isValid = words.length >= 2 && words.every((word) => /^\p{L}{3,}$/u.test(word));

  return isValid ? null : 'nome must have at least two words with at least 3 letters each';
}

export function validatePhone(phone) {
  if (typeof phone !== 'string') {
    return 'telefone is required';
  }

  const digits = phone.replace(/\D/g, '');
  const isValid = /^\+?[\d\s()-]+$/.test(phone.trim()) && digits.length >= 10 && digits.length <= 13;

  return isValid ? null : 'telefone must have between 10 and 13 digits';
}
