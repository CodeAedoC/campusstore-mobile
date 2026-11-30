import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryCard } from '@/components/CategoryCard';
import { Colors, Spacing } from '@/constants/theme';
import { Category, categories } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim();

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandBlock}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.locationText}>Scaler School of Technology</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>Campus Pickup</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>Find campus essentials</Text>
          <View style={styles.searchInputRow}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search notebooks, snacks, study gear..."
              placeholderTextColor={Colors.light.textMuted}
            />
            {searchQuery.length > 0 && (
              <Pressable
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search query"
                style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
                <Text style={styles.clearButtonText}>Clear</Text>
              </Pressable>
            )}
          </View>

          {trimmedQuery.length > 0 && (
            <View style={styles.searchPreviewBox}>
              <Text style={styles.searchPreviewText}>Searching for: {trimmedQuery}</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Explore stationery, quick snacks, study gear, bottles, and hostel room essentials
            curated for students at Scaler School of Technology.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={handleCategoryPress}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
    gap: Spacing.xl,
  },
  header: {
    backgroundColor: Colors.light.surface,
    borderRadius: 16,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: Spacing.sm,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  brandBlock: {
    flex: 1,
    gap: 2,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.light.text,
    letterSpacing: -0.4,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  statusBadge: {
    backgroundColor: Colors.light.accentGreenBg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 999,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.light.accentGreenText,
  },
  tagline: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  searchSection: {
    gap: Spacing.sm,
  },
  searchLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.text,
  },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingLeft: Spacing.md,
    paddingRight: Spacing.sm,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    height: 46,
    fontSize: 15,
    color: Colors.light.text,
  },
  clearButton: {
    backgroundColor: Colors.light.primarySoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: 8,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  pressed: {
    opacity: 0.75,
  },
  searchPreviewBox: {
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: 10,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.primarySoft,
  },
  searchPreviewText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.light.textSecondary,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
