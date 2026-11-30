import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={styles.fallbackBox}>
          <Text style={styles.fallbackText}>{product.name.slice(0, 2).toUpperCase()}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity} numberOfLines={1}>
          {product.quantity}
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.light.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.light.border,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 118,
    backgroundColor: Colors.light.backgroundElement,
  },
  fallbackBox: {
    width: '100%',
    height: 118,
    backgroundColor: Colors.light.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.light.primary,
  },
  content: {
    padding: Spacing.md,
    gap: 4,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
    lineHeight: 19,
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: Colors.light.textMuted,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.light.text,
  },
  addButton: {
    backgroundColor: Colors.light.primarySoft,
    borderWidth: 1,
    borderColor: Colors.light.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.light.primary,
  },
  pressed: {
    opacity: 0.75,
  },
});
