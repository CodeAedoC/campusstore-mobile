import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

export default function HomeScreen() {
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
              placeholder="Search notebooks, snacks, study gear..."
              placeholderTextColor={Colors.light.textMuted}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Explore stationery, quick snacks, study gear, bottles, and hostel room essentials
            curated for students at Scaler School of Technology.
          </Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Curated for Campus Life</Text>
            <Text style={styles.infoBody}>
              From lab notebooks and pens before a morning lecture to late-night study snacks and
              insulated flasks, browse everything available at the student desk.
            </Text>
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
    paddingHorizontal: Spacing.md,
  },
  searchInput: {
    flex: 1,
    height: 46,
    fontSize: 15,
    color: Colors.light.text,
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
  infoCard: {
    backgroundColor: Colors.light.backgroundElement,
    borderRadius: 14,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.light.primarySoft,
    gap: Spacing.xs,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.light.primary,
  },
  infoBody: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.light.textSecondary,
  },
});
