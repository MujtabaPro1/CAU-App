import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/store';
import Navigation from '@/navigation/Navigation';
import { ThemeProvider } from '@/providers/themeProvider';
import {SafeScreen} from "@/components/templates";
import { SafeAreaView } from 'react-native-safe-area-context';

const App = () => {

  return (

      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <ThemeProvider >
              <SafeScreen>
                    <Navigation />
              </SafeScreen>
            </ThemeProvider>
        </PersistGate>
      </Provider>

  );
};

export default App;
