export const sum = <T>(arr: T[], key: keyof T, init?: number) => {
  return arr.reduce((acc, rec) => {
    return Number(acc) + Number(rec[key]);
  }, init || 0);
};
