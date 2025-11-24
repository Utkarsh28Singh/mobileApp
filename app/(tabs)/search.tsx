import MovieCard from '@/components/MovieCard'
import SearchBar from '@/components/SearchBar'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useTheme } from '@/context/ThemeContext'
import { getPopularMovies } from '@/services/api'
import useFetch from '@/services/useFetch'
import React, { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'

const Search = () => {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const { data: movies, loading: moviesLoading, error: moviesError, reset: reset, refetch: loadMovies} = useFetch(()=> getPopularMovies({query: searchTerm}), false);

  useEffect(() => {
    const timeOutId = setTimeout(async () => {
    if (searchTerm.trim()) {
      await loadMovies();
    } else {
      reset();
    }}, 500);

    return () => clearTimeout(timeOutId);
  }, [searchTerm]);

  return (
    <View className={theme === 'dark' ? 'flex-1 bg-secondary' : 'flex-1 bg-white'}>
        <Image source={images.bg} className="absolute w-full z-0"/>
        <FlatList data={movies} renderItem={({item}) => {
          return <MovieCard {...item}/>
        }}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        className="mt-20 px-5 pb-32"
        columnWrapperStyle={{justifyContent: "center", marginVertical: 16, gap: 16}}
        contentContainerStyle={{paddingBottom: 100}}
        ListHeaderComponent={
          <>
            <View className='w-full flex-row justify-center mt-20 items-center'>
              <Image source={icons.logo} className="w-12 h-10"/>
            </View> 

            <View className='my-5'>
              <SearchBar placeHolder="Find your cuts" value={searchTerm} setSearchTerm={setSearchTerm} />
            </View>

            {moviesLoading && <ActivityIndicator size="large" color="#0000ff" className='my-3'/>}
            {moviesError && <Text className='text-red-500 my-3'>Something went wrong: {moviesError.message}</Text>}
            {!moviesLoading && !moviesError && searchTerm.trim() && movies && movies?.length > 0 && (
              <Text className={theme === 'dark' ? 'text-xl text-white font-bold' : 'text-xl text-black font-bold'}>Search results for - {' '}
                <Text className={theme === 'dark' ? 'text-white font-bold text-lg mb-5' : 'text-black font-bold text-lg mb-5'}>{searchTerm}</Text>
              </Text>
            ) }
          </>
        }
        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View className='mt-10 px-5'>
              <Text className={theme === 'dark' ? 'text-gray-400 text-center' : 'text-gray-600 text-center'}>{searchTerm.trim() ? 'No movies found ': 'Search for a movie'}</Text>
            </View>
          ) : null
        }

        />
    </View>
  )
}

export default Search