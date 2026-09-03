import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoriesView } from '@/components/categories-view';
import { BottomNavigation } from '@/components/bottom-navigation';
import { DashboardView } from '@/components/dashboard-view';
import { ProductForm } from '@/components/product-form';
import { ProductList } from '@/components/product-list';
import { TopNavigation } from '@/components/top-navigation';
import { Palette } from '@/constants/theme';
import { useInventory } from '@/hooks/use-inventory';
import type { AppSection, AuthSession } from '@/types/inventory';

const sectionTitles: Record<AppSection, string> = {
  home: 'Inventory',
  add: 'Add mainboard',
  products: 'Mainboards',
  categories: 'Categories',
};

type InventoryScreenProps = {
  session: AuthSession;
  onLogout: () => Promise<void>;
};

export function InventoryScreen({ session, onLogout }: InventoryScreenProps) {
  const window = useWindowDimensions();
  const isWeb = process.env.EXPO_OS === 'web';
  const showDeviceFrame = isWeb && window.width >= 520;
  const inventory = useInventory(session.token, onLogout);
  const canManageProducts = session.user.role === 'admin';

  const webFrameSize = showDeviceFrame
    ? {
        width: Math.min(Math.max(window.width - 24, 320), 430),
        height: Math.min(Math.max(window.height - 32, 580), 860),
      }
    : undefined;

  return (
    <SafeAreaView
      style={[styles.safeArea, showDeviceFrame && styles.webSafeArea]}
      edges={['top', 'bottom']}>
      <View
        style={[
          styles.deviceFrame,
          showDeviceFrame ? [styles.webDeviceFrame, webFrameSize] : styles.nativeDeviceFrame,
        ]}>
        {showDeviceFrame && (
          <>
            <View style={[styles.hardwareButton, styles.leftButtonTop]} />
            <View style={[styles.hardwareButton, styles.leftButtonBottom]} />
            <View style={[styles.hardwareButton, styles.rightButton]} />
          </>
        )}

        <View style={[styles.appShell, showDeviceFrame && styles.webAppShell]}>
          <TopNavigation
            title={
              inventory.activeSection === 'add' && inventory.editingProduct
                ? 'Edit mainboard'
                : sectionTitles[inventory.activeSection]
            }
            menuOpen={inventory.menuOpen}
            onToggleMenu={inventory.toggleMenu}
            onSelect={inventory.selectSection}
            user={session.user}
            onLogout={() => void onLogout()}
          />

          <View style={styles.contentArea}>
            {inventory.menuOpen && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Dismiss navigation menu"
                onPress={inventory.closeMenu}
                style={styles.menuBackdrop}
              />
            )}

            {inventory.activeSection === 'products' && (
              <ProductList
                products={inventory.filteredProducts}
                totalProducts={inventory.totalProducts}
                query={inventory.query}
                lowStockOnly={inventory.lowStockOnly}
                sortOption={inventory.sortOption}
                catalogError={inventory.catalogError}
                catalogMode={inventory.catalogMode}
                isLoading={inventory.isLoading}
                lastUpdatedAt={inventory.lastUpdatedAt}
                onChangeQuery={inventory.setQuery}
                onToggleLowStock={inventory.toggleLowStock}
                onChangeSort={inventory.setSortOption}
                onClearFilters={inventory.clearFilters}
                onAddProduct={inventory.startAddProduct}
                onEditProduct={inventory.startEditProduct}
                onDeleteProduct={inventory.deleteProduct}
                canManageProducts={canManageProducts}
                deletingProductId={inventory.deletingProductId}
                onRefresh={inventory.refreshProducts}
              />
            )}
            {inventory.activeSection === 'home' && (
              <DashboardView
                products={inventory.products}
                catalogMode={inventory.catalogMode}
                lastUpdatedAt={inventory.lastUpdatedAt}
                onViewProducts={() => inventory.selectSection('products')}
              />
            )}
            {inventory.activeSection === 'add' && canManageProducts && (
              <ProductForm
                key={inventory.editingProduct?.id ?? 'new-product'}
                product={inventory.editingProduct}
                onCancel={() => inventory.selectSection('products')}
                onSubmit={inventory.editingProduct ? inventory.editProduct : inventory.addProduct}
              />
            )}
            {inventory.activeSection === 'categories' && (
              <CategoriesView products={inventory.products} />
            )}
          </View>

          <BottomNavigation
            active={inventory.activeSection}
            onChange={inventory.selectSection}
            canManageProducts={canManageProducts}
          />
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
    backgroundColor: '#E2E7ED',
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
    borderColor: '#B9C1CC',
    borderRadius: 38,
    backgroundColor: '#CDD3DC',
    boxShadow: '0 8px 8px rgba(7, 9, 14, 0.18)',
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
