import * as Yup from "yup";

export const userSchema = Yup.object({

  firstName: Yup.string()
    .trim()
    .min(3, "First Name must be at least 3 characters")
    .max(20, "First Name cannot exceed 20 characters")
    .required("First Name is required"),

  lastName: Yup.string()
    .trim()
    .min(3, "Last Name must be at least 3 characters")
    .max(20, "Last Name cannot exceed 20 characters")
    .required("Last Name is required"),

  age: Yup.number()
    .typeError("Age must be a number")
    .min(18, "Age must be between 18 and 70")
    .max(70, "Age must be between 18 and 70")
    .required("Age is required"),

  gender: Yup.string()
    .required("Gender is required"),

  email: Yup.string()
    .email("Email must be a valid email")
    .required("Email is required"),

  phone: Yup.string()
    .matches(
      /^03[0-9]{9}$/,
      "Phone Number must contain exactly 11 digits"
    )
    .required("Phone Number is required"),

  password: Yup.string()
    .min(
      8,
      "Password must be at least 8 characters"
    )
    .matches(
      /[A-Z]/,
      "Password must contain at least one uppercase letter"
    )
    .matches(
      /[a-z]/,
      "Password must contain at least one lowercase letter"
    )
    .matches(
      /[0-9]/,
      "Password must contain at least one number"
    )
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one special character"
    )
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf(
      [Yup.ref("password")],
      "Passwords must match"
    )
    .required("Confirm Password is required"),

});