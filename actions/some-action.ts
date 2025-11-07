"use server";

export async function someAction(previousData: number) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return previousData + 1;
}
