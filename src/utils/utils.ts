function generateOrderNumber(sequence: number) {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  const number = String(sequence).padStart(4, "0");

  return `ORD-${year}${month}${day}-${number}`;
}
