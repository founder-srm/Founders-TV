export class ConflictError extends Error {
  constructor(msg?: string) {
    super("Conflict");
    this.name = "ConflictError";
    this.message = msg || "Conflict";
  }
}
