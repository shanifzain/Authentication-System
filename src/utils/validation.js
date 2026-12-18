
export const validateRegister = (formData) => {
  const errors = {};

  // Username validation
  const username = formData.username.trim();

  if (username.length < 3 || username.length > 20) {
    errors.username = "Username must be 3-20 characters";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(formData.email.trim())) {
    errors.email = "Enter a valid email";
  }

  // Password validation
  if (formData.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  // Full name validation
  if (formData.fullName.trim().length < 2) {
    errors.fullName = "Full name must be at least 2 characters";
  }

  return errors;
};
