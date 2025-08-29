
export const ERROR_RESPONSES = {
  NOT_FOUND: "Endpoint Not Found",
  INTERNAL_SERVER_ERROR: "Internal Server Error",
  USER_NOT_FOUND: "User Not Found",
  USER_ALREADY_EXISTS: "User Already Exists",
  ERROR_GENERATING_TOKEN: "Error generating token",
  INVALID_CREDENTIALS: "Invalid Credentials",
  NO_TOKEN_PROVIDED: "No token provided",
  INVALID_TOKEN: "Invalid token",
  ACCOUNT_BANNED: "Account has been Deleted",
  USERNAME_REQUIRED: "Username is required",
  EMAIL_REQUIRED: "Email is required",
  PASSWORD_REQUIRED: "Password is required",
  USERNAME_REQUIRED_MIN_3: "Username must be at least 3 characters long",
  EMAIL_INVALID: "Invalid email format",
  PASSWORD_REQUIRED_MIN_6: "Password must be at least 6 characters long"
} as const;
