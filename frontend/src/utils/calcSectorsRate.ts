export default function (
  faculties: Faculty[],
  chairs: Chair[],
  statItems: Statistics[]
) {
  let given_rate = 0;
  faculties.forEach((f) => {
    const chairsNum = chairs.filter((c) => c.faculty._id === f._id).length;
    statItems.forEach((s) => {
      if (s.faculty === f._id) {
        given_rate += s.given_rate / chairsNum / faculties.length;
      }
    });
  });

  return Number(given_rate.toFixed(2));
}
