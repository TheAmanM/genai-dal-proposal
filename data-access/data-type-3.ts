import "server-only";

export async function getSomeData() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const data = {
    id: "09DHUGBW3YNOKWG0",
    content: "This is some data",
  };

  return data;
}
