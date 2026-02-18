export class JsonUtil {
  static generateResponseEntity(
    status: boolean,
    errorCode: string,
    message: string,
    content: any
  ) {
    return {
      status,
      error_code: errorCode,
      message,
      content,
    };
  }
}