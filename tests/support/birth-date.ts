function formatDate(date: Date) {
  return `${String(date.getUTCDate()).padStart(2, '0')}/${String(date.getUTCMonth() + 1).padStart(2, '0')}/${date.getUTCFullYear()}`;
}

export function birthDateAtAge(age: number, reference = new Date()) {
  const birthDate = new Date(Date.UTC(reference.getUTCFullYear() - age, reference.getUTCMonth(), reference.getUTCDate()));
  return formatDate(birthDate);
}

export function birthDateBeforeAge(age: number, reference = new Date()) {
  const birthDate = new Date(Date.UTC(reference.getUTCFullYear() - age, reference.getUTCMonth(), reference.getUTCDate() + 1));
  return formatDate(birthDate);
}
