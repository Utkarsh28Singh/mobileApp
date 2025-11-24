export const TBDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
    }
}

export const getPopularMovies = async ({query}: {query: string}): Promise<Movie[]> => {
    const endpoint = query ? `${TBDB_CONFIG.BASE_URL}/search/movie?query${query}api_key=${TBDB_CONFIG.API_KEY}&language=en-US&page=1&query=${query}` : `${TBDB_CONFIG.BASE_URL}/movie/popular?api_key=${TBDB_CONFIG.API_KEY}&language=en-US&page=1`;
    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TBDB_CONFIG.headers,
    });

    if (!response.ok) {
        throw new Error('Failed to fetch popular movies');
    }
    const data = await response.json();
    return data.results;

}

export const fetchMovieDetails = async (
  movieId: string
): Promise<MovieDetails> => {
  try {
    const response = await fetch(
      `${TBDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TBDB_CONFIG.API_KEY}`,
      {
        method: "GET",
        headers: TBDB_CONFIG.headers,
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch movie details: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};

export const fetchMovieVideos = async (movieId: string) => {
  try {
    const response = await fetch(
      `${TBDB_CONFIG.BASE_URL}/movie/${movieId}/videos?api_key=${TBDB_CONFIG.API_KEY}&language=en-US`,
      {
        method: 'GET',
        headers: TBDB_CONFIG.headers,
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch movie videos: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results; // array of videos
  } catch (error) {
    console.error('Error fetching movie videos:', error);
    throw error;
  }
};