import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import type { ProductDraft } from '@/types/inventory';

type ProductFormProps = {
  onCancel: () => void;
  onSubmit: (draft: ProductDraft) => void;
};

const categoryOptions = ['AMD B650', 'AMD B650E', 'Intel Z790'];

export function ProductForm({ onCancel, onSubmit }: ProductFormProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categoryOptions[0]);
  const [sku, setSku] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [locationCount, setLocationCount] = useState('1');
  const [error, setError] = useState<string | null>(null);

  const submitProduct = () => {
    const numericPrice = Number(price);
    const numericStock = Number(stock);
    const numericLocations = Number(locationCount);

    if (!name.trim() || !sku.trim()) {
      setError('Enter a product name and SKU.');
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('Price must be greater than zero.');
      return;
    }

    if (!Number.isInteger(numericStock) || numericStock < 0) {
      setError('Stock must be a whole number of zero or more.');
      return;
    }

    if (!Number.isInteger(numericLocations) || numericLocations < 1) {
      setError('Store count must be at least one.');
      return;
    }

    setError(null);
    onSubmit({
      name: name.trim(),
      category,
      sku: sku.trim(),
      price: numericPrice,
      stock: numericStock,
      locationCount: numericLocations,
    });
  };

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}>
      <View style={styles.signalRow}>
        <View style={styles.signalDot} />
        <Text style={styles.signalText}>New catalog entry</Text>
      </View>
      <Text selectable style={styles.pageTitle}>Add a mainboard</Text>
      <Text style={styles.pageSubtitle}>
        Create a session entry with the same fields used by products.json.
      </Text>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Local session entry</Text>
        <Text style={styles.noticeText}>
          This form updates the current app session. Add the same record to products.json to publish it.
        </Text>
      </View>

      <View style={styles.formSection}>
        <Field
          label="Product name"
          value={name}
          onChangeText={setName}
          placeholder="e.g. ASUS TUF Gaming B650-Plus"
          autoCapitalize="words"
        />

        <Field
          label="SKU"
          value={sku}
          onChangeText={setSku}
          placeholder="AS-B650-TUF"
          autoCapitalize="characters"
        />

        <View style={styles.categoryGroup}>
          <Text style={styles.fieldLabel}>Category</Text>
          <View style={styles.categoryOptions}>
            {categoryOptions.map((option) => {
              const selected = category === option;

              return (
                <Pressable
                  key={option}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  onPress={() => setCategory(option)}
                  style={({ pressed }) => [
                    styles.categoryOption,
                    selected && styles.categoryOptionSelected,
                    pressed && styles.buttonPressed,
                  ]}>
                  <Text
                    style={[
                      styles.categoryOptionText,
                      selected && styles.categoryOptionTextSelected,
                    ]}>
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.fieldRow}>
          <View style={styles.fieldColumn}>
            <Field
              label="Price (THB)"
              value={price}
              onChangeText={setPrice}
              placeholder="7490"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.fieldColumn}>
            <Field
              label="Stock"
              value={stock}
              onChangeText={setStock}
              placeholder="10"
              keyboardType="number-pad"
            />
          </View>
        </View>

        <Field
          label="Store count"
          value={locationCount}
          onChangeText={setLocationCount}
          placeholder="1"
          keyboardType="number-pad"
        />
      </View>

      {error && (
        <Text selectable accessibilityLiveRegion="assertive" style={styles.errorText}>
          {error}
        </Text>
      )}

      <View style={styles.actionRow}>
        <Pressable
          accessibilityRole="button"
          onPress={onCancel}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}>
          <Text style={styles.secondaryButtonText}>Cancel</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={submitProduct}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
          <Text style={styles.primaryButtonText}>Add to inventory</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'numeric' | 'number-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
};

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'none',
}: FieldProps) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Palette.textMuted}
        selectionColor={Palette.accent}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  signalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  signalDot: {
    width: 8,
    height: 8,
    borderRadius: Radius.pill,
    backgroundColor: Palette.violet,
  },
  signalText: {
    color: Palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  pageTitle: {
    color: Palette.text,
    fontSize: 29,
    lineHeight: 34,
    fontWeight: '900',
    letterSpacing: -0.7,
  },
  pageSubtitle: {
    color: Palette.textMuted,
    fontSize: 14,
    lineHeight: 21,
  },
  notice: {
    gap: Spacing.xs,
    borderRadius: Radius.md,
    backgroundColor: '#1B1831',
    padding: Spacing.md,
  },
  noticeTitle: {
    color: Palette.violet,
    fontSize: 12,
    fontWeight: '900',
  },
  noticeText: {
    color: Palette.textMuted,
    fontSize: 11,
    lineHeight: 17,
  },
  formSection: {
    gap: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Palette.border,
    paddingTop: Spacing.lg,
  },
  fieldGroup: {
    gap: Spacing.sm,
  },
  fieldLabel: {
    color: Palette.text,
    fontSize: 12,
    fontWeight: '800',
  },
  input: {
    minHeight: 50,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.surface,
    color: Palette.text,
    fontSize: 14,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  categoryGroup: {
    gap: Spacing.sm,
  },
  categoryOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryOption: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Palette.border,
    backgroundColor: Palette.surface,
    paddingHorizontal: Spacing.md,
  },
  categoryOptionSelected: {
    borderColor: Palette.accent,
    backgroundColor: Palette.accent,
  },
  categoryOptionText: {
    color: Palette.textMuted,
    fontSize: 11,
    fontWeight: '800',
  },
  categoryOptionTextSelected: {
    color: Palette.ink,
  },
  fieldRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  fieldColumn: {
    flex: 1,
  },
  errorText: {
    color: Palette.danger,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  secondaryButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Palette.border,
    paddingHorizontal: Spacing.lg,
  },
  secondaryButtonText: {
    color: Palette.text,
    fontSize: 13,
    fontWeight: '800',
  },
  primaryButton: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
    backgroundColor: Palette.accent,
    paddingHorizontal: Spacing.lg,
  },
  primaryButtonText: {
    color: Palette.ink,
    fontSize: 13,
    fontWeight: '900',
  },
  buttonPressed: {
    opacity: 0.72,
  },
});
