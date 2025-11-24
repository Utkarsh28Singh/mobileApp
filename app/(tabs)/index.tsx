import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { getPopularMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";

import { useTheme } from '@/context/ThemeContext';
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";

export default function Index() {

  const router = useRouter();
  const { theme } = useTheme();
  const { data: movies, loading: moviesLoading, error: moviesError} = useFetch(()=> getPopularMovies({query: "Avengers"}));
  
  return (
    <View className={theme === 'dark' ? 'flex-1 bg-secondary' : 'flex-1 bg-white'}>
        <Image source={images.bg} className="absolute w-full z-0"/>
        <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{minHeight: '100%', paddingBottom: 10}}>
           <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto"/>
           {
            moviesLoading ? (<ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center"/>): moviesError ? (
              <Text className="text-red-500 mt-10 self-center">Something went wrong: {moviesError.message}</Text>
            ) : (
              <View className="flex-1 mt-5">
                <SearchBar onPress={() => router.push("/search")} placeHolder="Find you cuts"
                />
                <>
                 <Text className={theme === 'dark' ? 'text-white font-bold text-lg mt-10 mb-5' : 'text-black font-bold text-lg mt-10 mb-5'}>Popular Movies</Text>
                 <FlatList 
                   data = {movies}
                   renderItem={( {item} )=> {
                     return (
                       <MovieCard {...item}/>
                     )
                   }}
                   keyExtractor= { (item) => item.id.toString() }
                   numColumns={3}
                   columnWrapperStyle={{justifyContent: 'flex-start', marginBottom: 10, gap: 20, paddingRight: 5}}
                   className="mt-2 pb-32"
                   scrollEnabled={false}
                   />
                </>
             </View>
            )
           }
          
        </ScrollView>
    </View>
  );
}
