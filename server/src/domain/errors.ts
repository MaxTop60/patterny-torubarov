export class ValidationException extends Error {
  public readonly errors: string[];

  constructor(errors: string[]) {
    super('Ошибка валидации модели популяции');
    this.name = 'ValidationException';
    this.errors = errors;
  }
}