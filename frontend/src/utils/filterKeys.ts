import objectKeys from "./objectKeys";

export default function (store: any, needs: any) {
  const keys = objectKeys(needs);

  for (let i = 0; i < keys.length; i++) {
    const key: any = keys[i];
    if (key) {
      // Check if the store has data property and if it has length
      if (store[key].data && store[key].data.length) {
        delete needs[key];
      }
    }
  }
  return objectKeys(needs);
}