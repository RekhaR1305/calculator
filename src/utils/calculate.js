export const evaluateExpression = (expression) => {
  try {
    // eslint-disable-next-line no-eval
    return eval(expression);
  } catch {
    return "Error";
  }
};
