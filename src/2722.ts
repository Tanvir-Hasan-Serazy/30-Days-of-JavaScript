type JSONValue =
  | null
  | boolean
  | number
  | string
  | JSONValue[]
  | { [key: string]: JSONValue };
type ArrayType = { id: number } & Record<string, JSONValue>;

function join(arr1: ArrayType[], arr2: ArrayType[]): ArrayType[] {
  const result: any = {};
  for (let index = 0; index < arr1.length; index++) {
    result[arr1[index].id] = arr1[index];
  }

  for (let index = 0; index < arr2.length; index++) {
    if (result[arr2[index].id]) {
      for (const key in arr2[index]) {
        result[arr2[index].id][key] = arr2[index][key];
      }
    } else {
      result[arr2[index].id] = arr2[index];
    }
  }

  return Object.values(result);
}
