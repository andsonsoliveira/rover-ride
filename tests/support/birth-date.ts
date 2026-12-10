export function birthDateAtAge(age: number, reference = new Date()) {
  const birthDate = new Date(Date.UTC(reference.getUTCFullYear() - age, reference.getUTCMonth(), reference.getUTCDate()));
  return `${String(birthDate.getUTCDate()).padStart(2, '0')}/${String(birthDate.getUTCMonth() + 1).padStart(2, '0')}/${birthDate.getUTCFullYear()}`;
}

export function birthDateBeforeAge(age: number, reference = new Date()) {
  const birthDate = new Date(Date.UTC(reference.getUTCFullYear() - age, reference.getUTCMonth(), reference.getUTCDate() + 1));
  return `${String(birthDate.getUTCDate()).padStart(2, '0')}/${String(birthDate.getUTCMonth() + 1).padStart(2, '0')}/${birthDate.getUTCFullYear()}`;
}
