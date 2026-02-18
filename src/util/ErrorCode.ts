export enum ErrorCode {
  SUCCESS = "200",
  VALIDATION_ERROR = "E400",
  UNIDENTIFIED_EXCEPTION = "E500"
}

export const ErrorMessages: Record<ErrorCode, string> = {
  [ErrorCode.SUCCESS]: "Success",
  [ErrorCode.VALIDATION_ERROR]: "Validation failed",
  [ErrorCode.UNIDENTIFIED_EXCEPTION]: "Unidentified server error"
};