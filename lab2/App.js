// Lab 2 - Student Profile (View and Text Components)
// Name: Lara Pauline B. Casinillo | BSCS 3-3

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <Text style={styles.label}>Name:</Text>
      <Text style={styles.value}>Lara Pauline B. Casinillo</Text>

      <Text style={styles.label}>Age:</Text>
      <Text style={styles.value}>20</Text>

      <Text style={styles.label}>Course/Year/Section:</Text>
      <Text style={styles.value}>BS Computer Science, 3rd Year, Section 3</Text>

      <Text style={styles.label}>About Me:</Text>
      <Text style={styles.value}>
        Software development isn't my biggest passion. I'm more interested in networking and discrete mathematics.
      </Text>

      <Text style={styles.label}>Achievements:</Text>
      <Text style={styles.value}>- Consistent Honor Student (Elementary - Senior High School)</Text>
      <Text style={styles.value}>- Nasurvive 1st and 2nd year ng ComSci</Text>

      <Text style={styles.label}>Skills:</Text>
      <Text style={styles.value}>- Ctrl+C and Ctrl+V</Text>
      <Text style={styles.value}>- Cramming Expert</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  value: {
    fontSize: 13,
    color: '#222',
    marginTop: 2,
  },
});
