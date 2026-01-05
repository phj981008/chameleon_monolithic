export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  
  const errors = [];
  if (password.length < minLength) errors.push(`Minimum ${minLength} characters`);
  if (!hasUpperCase) errors.push("At least one uppercase letter");
  if (!hasLowerCase) errors.push("At least one lowercase letter");
  if (!hasNumber) errors.push("At least one number");
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const isRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim() !== '';
};
