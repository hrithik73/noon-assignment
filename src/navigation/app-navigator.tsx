import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProductGalleryScreen } from '~/screens/product-gallery-screen';
import { ProductDetailScreen } from '~/screens/product-detail-screen';
import { colors, typography } from '~/design-system';
import { RootStackParamList } from '~/types';
import { CartBadge } from '~/components/cart-badge';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.surface,
          },
          headerShadowVisible: false,
          headerTitleStyle: {
            ...typography.titleMd,
            color: colors.textPrimary,
          },
          headerTintColor: colors.textPrimary,
        }}
      >
        <Stack.Screen
          name='Gallery'
          component={ProductGalleryScreen}
          options={{
            title: 'noon.',
            headerRight: () => <CartBadge />,
            headerLargeTitle: true,
            headerLargeTitleStyle: {
              ...typography.displayMd,
              color: colors.textPrimary,
            },
          }}
        />
        <Stack.Screen
          name='ProductDetail'
          component={ProductDetailScreen}
          options={{
            title: '',
            headerTransparent: true,
            headerRight: () => <CartBadge />,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
