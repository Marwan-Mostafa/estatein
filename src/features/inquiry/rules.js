import { isEmail, isFilled, isPhone } from '../../lib/validation.js';

export const CONTACT_VALUES = { firstName: '', lastName: '', email: '', phone: '' };
export const CONTACT_RULES = {
  firstName: isFilled,
  lastName: isFilled,
  email: isEmail,
  phone: isPhone,
};
