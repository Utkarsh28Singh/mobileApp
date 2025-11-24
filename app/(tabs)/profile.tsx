import { images } from '@/constants/images';
import { useSaved } from '@/context/SavedContext';
import { useTheme } from '@/context/ThemeContext';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const Profile = () => {
  const { saved, clearAll } = useSaved();
  const { theme, toggleTheme } = useTheme();

  return (
    <View className={theme === 'dark' ? 'flex-1 bg-secondary' : 'flex-1 bg-white'}>
      <Image source={images.bg} className="absolute w-full z-0" />

      <View className="flex-1 items-center justify-start pt-20 px-6">
        <View className={theme === 'dark' ? 'w-28 h-28 rounded-full overflow-hidden bg-white/10 items-center justify-center' : 'w-28 h-28 rounded-full overflow-hidden bg-gray-100 items-center justify-center'}>
          <Image
            source={images.logo}
            style={{ width: 96, height: 96, borderRadius: 48 }}
            resizeMode="contain"
          />
        </View>

        <Text className={theme === 'dark' ? 'text-white text-2xl font-bold mt-4' : 'text-black text-2xl font-bold mt-4'}>Guest User</Text>
        <Text className={theme === 'dark' ? 'text-gray-300 mt-1' : 'text-gray-600 mt-1'}>guest@example.com</Text>

        <View className="mt-6 w-full">
          <View className={theme === 'dark' ? 'flex-row justify-between items-center px-4 py-3 bg-dark-200 rounded-lg mb-3' : 'flex-row justify-between items-center px-4 py-3 bg-gray-100 rounded-lg mb-3'}>
            <Text className={theme === 'dark' ? 'text-white font-semibold' : 'text-black font-semibold'}>Theme</Text>
            <TouchableOpacity onPress={() => toggleTheme()} className={theme === 'dark' ? 'px-3 py-2 rounded-md bg-white/10' : 'px-3 py-2 rounded-md bg-black/5'}>
              <Text className={theme === 'dark' ? 'text-white' : 'text-black'}>{theme === 'dark' ? 'Dark' : 'Light'}</Text>
            </TouchableOpacity>
          </View>
          <View className={theme === 'dark' ? 'flex-row justify-between items-center px-4 py-3 bg-dark-200 rounded-lg' : 'flex-row justify-between items-center px-4 py-3 bg-gray-100 rounded-lg'}>
            <Text className={theme === 'dark' ? 'text-white font-semibold' : 'text-black font-semibold'}>Saved Movies</Text>
            <Text className={theme === 'dark' ? 'text-white font-bold' : 'text-black font-bold'}>{saved.length}</Text>
          </View>

          <TouchableOpacity
            onPress={clearAll}
            className="mt-4 bg-primary py-3 rounded-lg items-center"
          >
            <Text className="text-white font-semibold">Clear Saved</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Profile