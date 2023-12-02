const sliceString = (data: string) => {
  return data.length > 110 ? data.slice(0, 110) + "..." : data;
};

export default sliceString;
