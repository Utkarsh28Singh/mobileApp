import { icons } from '@/constants/icons';
import { useSaved } from '@/context/SavedContext';
import { useTheme } from '@/context/ThemeContext';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const MovieCard = ({ id, poster_path, title, vote_average }: any) => {
  const { isSaved, toggleSave } = useSaved();
  const saved = isSaved(id);
  const { theme } = useTheme();

  const iconTint = saved ? '#ffd700' : theme === 'dark' ? '#ffffff' : '#111827';

  const posterSource = poster_path
    ? { uri: `https://image.tmdb.org/t/p/w500${poster_path}` }
    : { uri: 'https://via.placeholder.com/500x750?text=No+Image' };

  return (
    <View className="w-[30%] relative">
      <TouchableOpacity
        onPress={() => toggleSave({ id, poster_path, title, vote_average })}
        className={theme === 'dark' ? 'absolute right-2 top-2 z-10 bg-black/40 rounded-full p-1' : 'absolute right-2 top-2 z-10 bg-white/80 rounded-full p-1'}
        accessibilityLabel={saved ? 'Remove bookmark' : 'Save bookmark'}
      >
        <Image
          source={icons.save}
          style={{ width: 20, height: 20, tintColor: iconTint }}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity>
          <Image
            source={posterSource}
            className="w-full h-52 rounded-lg mb-2"
            resizeMode="cover"
          />
          <Text className={theme === 'dark' ? 'text-white font-semibold' : 'text-black font-semibold'} numberOfLines={1}>
            {title}
          </Text>

          <View className="flex-row items-center">
            <Image source={icons.star} className="size-4 mr-1" />
            <Text className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{vote_average}</Text>
          </View>
        </TouchableOpacity>
      </Link>
    </View>
  );
};

export default MovieCard;
