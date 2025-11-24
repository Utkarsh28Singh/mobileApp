import MovieCard from '@/components/MovieCard'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useSaved } from '@/context/SavedContext'
import { useTheme } from '@/context/ThemeContext'
import React from 'react'
import { FlatList, Image, Text, View } from 'react-native'

const Saved = () => {
  const { saved } = useSaved();
  const { theme } = useTheme();

  if (!saved.length) {
    return (
      <View className={theme === 'dark' ? 'flex-1 justify-center items-center bg-secondary' : 'flex-1 justify-center items-center bg-white'}>
        <Image source={images.bg} className="absolute w-full z-0 top-0"/>
        <Text className={theme === 'dark' ? 'text-white' : 'text-black'}>No saved movies yet.</Text>
      </View>
    );
  }

  return (
    <View className={theme === 'dark' ? 'flex-1 bg-secondary' : 'flex-1 bg-white'}>
      <Image source={images.bg} className="absolute w-full z-0"/>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={{ justifyContent: 'flex-start', gap: 16, marginVertical: 15, marginLeft: 10 }}
        renderItem={({ item }) => <MovieCard {...item} />}
        className="mt-20 px-5 pb-32"
        contentContainerStyle={{paddingBottom: 100}}
         ListHeaderComponent={
          <>
            <View className='w-full flex-row justify-center mt-20 items-center'>
              <Image source={icons.logo} className="w-12 h-10"/>
            </View>
          </>
        }
      />
    </View>
  )
}

export default Saved