
class HandleErrors {
  run(status, message) {
    if (!status && !message) {
      const error = new Error();
      error.message = "Internal Server Error";
      error.status = 500;
      return error;
    }
    if (message && !status) {
      const error = new Error();
      error.message = message;
      error.status = 500;
      return error;
    }
    const error = new Error();
    error.message = message;
    error.status = status;
    return error;
  }
}
export default new HandleErrors()