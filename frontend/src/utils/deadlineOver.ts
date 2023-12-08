export default function ({
  start_date,
  end_date,
}: {
  start_date: string;
  end_date: string;
}) {
  let endDate = new Date(end_date).getTime();
  let startDate = new Date(start_date).getTime();
  let now = new Date().getTime();
  return now > endDate + 86400000 || now < startDate;
}
