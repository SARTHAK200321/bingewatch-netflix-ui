const BASE_URL = "https://api.imdbapi.dev";

export const fetchMovies = async () => {
  try {
    const res = await fetch(`${BASE_URL}/titles`);
    const data = await res.json();

    if (data?.titles) {
      return data.titles;
    } else if (Array.isArray(data)) {
      return data;
    } else {
      return [];
    }
  } catch (err) {
    console.error(err);
    return [];
  }
};