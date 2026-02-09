import axios from "axios";
import type { MoviesResponse } from "../types/movie";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export async function fetchMovies(
  query: string,
  page: number
): Promise<MoviesResponse> {
  const { data } = await api.get<MoviesResponse>("/search/movie", {
    params: {
      query,
      page,
      language: "en-US",
      include_adult: false,
    },
  });

  return data;
}
