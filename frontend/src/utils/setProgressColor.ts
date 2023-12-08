export default function (
  currentRate: number,
  passingRate: number
): "success" | "danger" | "warning" {
  const rate = passingRate / 3;
  return currentRate > rate * 2
    ? "success"
    : currentRate > rate
    ? "warning"
    : "danger";
}
