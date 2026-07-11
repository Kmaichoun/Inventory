import { Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomNavigation } from '@/components/bottom-navigation';
import { DashboardView } from '@/components/dashboard-view';
import { FinanceView } from '@/components/finance-view';
import { ProductList } from '@/components/product-list';
import { StoresView } from '@/components/stores-view';
import { TopNavigation } from '@/components/top-navigation';
import { Palette } from '@/constants/theme';
import { useInventory } from '@/hooks/use-inventory';
import type { AppSection } from '@/types/inventory';

const sectionTitles: Record<AppSection, string> = {
  home: 'Dashboard',
  products: 'Products',
  stores: 'Stores',
  finance: 'Finance',
};

export function InventoryScreen() {
  const window = useWindowDimensions();
  const isWeb = Platform.OS === 'web';
  const inventory = useInventory();

  const webFrameSize = isWeb
    ? {
        width: Math.min(Math.max(window.width - 24, 320), 410),
        height: Math.min(Math.max(window.height - 32, 560), 820),
      }
    : undefined;

  return (
    <SafeAreaView
      style={[styles.safeArea, isWeb && styles.webSafeArea]}
      edges={['top', 'bottom']}>
      <View
        style={[
          styles.deviceFrame,
          isWeb ? [styles.webDeviceFrame, webFrameSize] : styles.nativeDeviceFrame,
        ]}>
        {isWeb && (
          <>
            <View style={[styles.hardwareButton, styles.leftButtonTop]} />
            <View style={[styles.hardwareButton, styles.leftButtonBottom]} />
            <View style={[styles.hardwareButton, styles.rightButton]} />
          </>
        )}

        <View style={[styles.appShell, isWeb && styles.webAppShell]}>
          <TopNavigation
            title={sectionTitles[inventory.activeSection]}
            menuOpen={inventory.menuOpen}
            onToggleMenu={inventory.toggleMenu}
            onSelect={inventory.selectSection}
          />

          <View style={styles.contentArea}>
            {inventory.menuOpen && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close navigation menu"
                onPress={inventory.closeMenu}
                style={styles.menuBackdrop}
              />
            )}

            {inventory.activeSection === 'products' && (
              <ProductList
                products={inventory.filteredProducts}
                totalProducts={inventory.products.length}
                query={inventory.query}
                lowStockOnly={inventory.lowStockOnly}
                onChangeQuery={inventory.setQuery}
                onToggleLowStock={inventory.toggleLowStock}
                onAddProduct={inventory.addSampleProduct}
              />
            )}
            {inventory.activeSection === 'home' && (
              <DashboardView onViewProducts={() => inventory.selectSection('products')} />
            )}
            {inventory.activeSection === 'stores' && <StoresView />}
            {inventory.activeSection === 'finance' && <FinanceView />}
          </View>

          <BottomNavigation active={inventory.activeSection} onChange={inventory.selectSection} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.ink,
  },
  webSafeArea: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8E8E8',
  },
  deviceFrame: {
    width: '100%',
    backgroundColor: Palette.ink,
  },
  nativeDeviceFrame: {
    flex: 1,
  },
  webDeviceFrame: {
    padding: 10,
    borderWidth: 2,
    borderColor: '#CACACA',
    borderRadius: 38,
    backgroundColor: '#DCDCDC',
    shadowColor: '#000000',
    shadowOpacity: 0.14,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  hardwareButton: {
    position: 'absolute',
    width: 6,
    borderRadius: 3,
    backgroundColor: '#C5C5C5',
  },
  leftButtonTop: {
    left: -6,
    top: 116,
    height: 38,
  },
  leftButtonBottom: {
    left: -6,
    top: 170,
    height: 62,
  },
  rightButton: {
    right: -6,
    top: 148,
    height: 78,
  },
  appShell: {
    flex: 1,
    width: '100%',
    alignSelf: 'center',
    backgroundColor: Palette.ink,
  },
  webAppShell: {
    overflow: 'hidden',
    borderRadius: 28,
  },
  contentArea: {
    flex: 1,
    position: 'relative',
  },
  menuBackdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 10,
    backgroundColor: '#00000099',
  },
});
