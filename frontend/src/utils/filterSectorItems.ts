export default function (
  sectorItems: SectorItems[],
  works: Works[]
): SectorItems[] {
  return sectorItems.filter((item) => {
    if (!works.find((work) => work.sector_item._id === item._id)) {
      return item;
    }
  });
}
