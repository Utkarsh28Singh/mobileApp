import StartupSplash from '@/components/StartupSplash';
import { SavedProvider } from '@/context/SavedContext';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { Stack } from "expo-router";
import { StatusBar, View } from "react-native";
import "./globals.css";

export default function RootLayout() {
  const ThemedRoot = ({ children }: { children: React.ReactNode }) => {
    const { theme } = useTheme();
    return (
      <View className={theme === 'dark' ? 'dark flex-1' : 'flex-1'}>{children}</View>
    );
  };

  return (
    <>
      <StatusBar hidden={true} />
      <ThemeProvider>
        <ThemedRoot>
          <SavedProvider>
            <Stack>
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen
                name="movies/[id]"
                options={{
                  headerShown: false,
                }}
              />
            </Stack>
            <StartupSplash />
          </SavedProvider>
        </ThemedRoot>
      </ThemeProvider>
    </>
  );
  
}
