
// Medicine Detail Screen
const MedicineDetailScreen = ({ route }) => {
  const { medicine } = route.params;
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Medicine Details</Text>
      <Text style={styles.detailText}>You selected: {medicine}</Text>
    </SafeAreaView>
  );
};