export class ServiceResponse<T> {
  constructor(
    public status: boolean,
    public content: T | null,
    public errorCode: string | null,
    public message: string
  ) {}

  static success<T>(data: T , code: string, message: string): ServiceResponse<T> {
    return new ServiceResponse(true, data, code, message);
  }

  static error(code: string, msg: string): ServiceResponse<null> {
    return new ServiceResponse<null>(false, null, code, msg);
  }
}