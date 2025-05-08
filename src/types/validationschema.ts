import Joi from "joi";

// Full name validation schema (no numbers allowed)
export const fullNameSchema = Joi.string()
.pattern(/^[^\d]*$/)  // No numbers allowed
.required()
  .messages({
    'string.pattern.base': 'Full name must not contain numbers.',
    'string.empty': 'Full name is required.',
  });

// Email validation schema (with domain constraints)

export const emailSchema = Joi.string()
  .pattern(/^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.(com|net|org|in)$/)
  .max(255)
  .required()
  .messages({
    'string.pattern.base': 'Please enter a valid email address.',
    'string.max': 'Email should not exceed 255 characters',
    'string.empty': 'Email is required.',
  });

// Selected course validation schema
export const selectedCourseSchema = Joi.object({
  id: Joi.any().required(), // id compulsory
  name: Joi.string().invalid('Select course').required(), // name 'Select course' nahi hona chahiye
}).required().messages({
  'any.required': 'Please select a valid course.',
  'string.invalid': 'Please select a valid course.',
});

export const formValidationSchema = Joi.object({
  fullName: fullNameSchema,
  email: emailSchema,
  selectedCourse: selectedCourseSchema, 

});