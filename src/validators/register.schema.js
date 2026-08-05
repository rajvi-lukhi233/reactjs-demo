import * as yup from "yup";
import { ROLES } from "../constants/roles";

export const ragisterSchema = yup.object({
  name: yup.string().required("Full Name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  role: yup
    .string()
    .oneOf([ROLES.ADMIN, ROLES.USER], "Select a valid role")
    .required("Role is required"),
});
