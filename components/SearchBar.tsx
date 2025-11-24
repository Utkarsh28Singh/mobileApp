import { icons } from '@/constants/icons';
import React from 'react';
import { Image, TextInput, View } from 'react-native';

interface Props {
  placeHolder: string;
  onPress?: () => void;
  value?: string;
  setSearchTerm?: (text: string) => void;
}

const SearchBar = ({ placeHolder, onPress, value, setSearchTerm }: Props) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        resizeMode="contain"
        style={{ width: 20, height: 20, tintColor: '#ab8bff' }}
      />

      <TextInput
        placeholder={placeHolder}
        value={value}
        onChangeText={(t) => {
          setSearchTerm?.(t);
        }}
        onPressIn={onPress}
        placeholderTextColor="#a8b5db"
        style={{ flex: 1, marginLeft: 8, color: '#ffffff' }}
      />
    </View>
  );
};

export default SearchBar