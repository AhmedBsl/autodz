export const validateRegistrationNumber = (regNumber) => {
  if (!regNumber || typeof regNumber !== 'string') {
    return false;
  }
  const pattern = /^\d{5}-\d{3}-\d{2}$/;
  return pattern.test(regNumber.trim());
};

export const formatRegistrationNumber = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 5) {
    return digits;
  } else if (digits.length <= 8) {
    return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  } else {
    return `${digits.slice(0, 5)}-${digits.slice(5, 8)}-${digits.slice(8, 10)}`;
  }
};

export const validatePassword = (password) => {
  if (!password || password.length < 8) {
    return { isValid: false, message: 'Le mot de passe doit contenir au moins 8 caractères' };
  }
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Le mot de passe doit contenir au moins une majuscule' };
  }
  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'Le mot de passe doit contenir au moins une minuscule' };
  }
  if (!/\d/.test(password)) {
    return { isValid: false, message: 'Le mot de passe doit contenir au moins un chiffre' };
  }
  return { isValid: true, message: '' };
};
