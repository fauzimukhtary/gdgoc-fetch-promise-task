const getTodo = async (id) => {
  try {
    console.log("Mengambil data dari database...");

    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/1`
    );

    if (!response.ok) {
      throw new Error("Data tak ditemukan!");
    }

    const dataAPI = await response.json();

    const { title } = dataAPI;

    console.log("Data ditemukan!");

    return `Judul TODO: ${title}`;
  } catch (error) {
    console.log(`Terjadi kesalahan: ${error.message}`);
  } finally {
    console.log("Program Selesai!");
  }
};

const main = async () => {
  console.log(await getTodo(1));
  console.log(await getTodo(2));
  console.log(await getTodo(4));
};

main();
