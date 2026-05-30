import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Image
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const EntryStock = ({ }) => {
  const navigation = useNavigation();
  
  const opening = 3; // static like screenshot
  const min = 5;

  const [consumed, setConsumed] = useState('1');
  const [received, setReceived] = useState('0');
  const [remarks, setRemarks] = useState('');

  const closing =
    (parseFloat(opening) || 0) -
    (parseFloat(consumed) || 0) +
    (parseFloat(received) || 0);

  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.subTitle}>Daily Consumption</Text>
          <Text style={styles.title}>Floor Cleaner</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()}>
     <Image
                 source={require('../images/Button.png')} // your icon only
                 style={{
                   width: 40, height: 40, 
                 }}
   
               />


        </TouchableOpacity>
      </View>

      {/* PRODUCT CARD */}
      <View style={styles.card}>
        <View style={styles.dot} />
        <View>
          <Text style={styles.cardTitle}>Floor Cleaner</Text>
          <Text style={styles.cardSub}>
            Opening stock: {opening} litres · Min: {min}
          </Text>
        </View>
      </View>

      {/* INPUT ROW */}
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>CONSUMED (LITRES)</Text>
          <TextInput
            value={consumed}
            editable={false}
            onChangeText={setConsumed}
            keyboardType="numeric"
            style={styles.input}
          />
        </View>

        <View style={{ width: 12 }} />

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>RECEIVED (LITRES)</Text>
          <TextInput
            value={received}
            editable={false}

            onChangeText={setReceived}
            keyboardType="numeric"
            style={styles.input}
          />
        </View>
      </View>

      {/* CLOSING STOCK */}
      <View style={styles.closingBox}>
        <Text style={styles.closingText}>Closing Stock</Text>
        <Text style={styles.closingValue}>{closing} litres</Text>
      </View>

      {/* REMARKS */}
      <Text style={styles.label}>REMARKS (OPTIONAL)</Text>
      <TextInput
        style={styles.textArea}
        multiline
        value={remarks}
        onChangeText={setRemarks}
      />

      {/* BUTTON */}
      <TouchableOpacity 
      onPress={()=>{
        navigation.navigate('StockSuccess')
      }}
      
      style={styles.saveBtn}>
        <Text style={styles.saveText}>Save Entry</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default EntryStock;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:Colors.white,
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop:20
  },

  subTitle: {
    color: '#9CA3AF',
    fontSize: 13,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 2,
  },

  close: {
    fontSize: 20,
    color: '#777',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8FA',
    padding: 14,
    borderRadius: 14,
    marginTop: 16,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF6C00',
    marginRight: 10,
  },

  cardTitle: {
    fontWeight: '700',
    fontSize: 16,
  },

  cardSub: {
    color: '#777',
    marginTop: 2,
  },

  row: {
    flexDirection: 'row',
    marginTop: 20,
  },

  label: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 6,
    fontWeight:"600"
  },

  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 16,
    backgroundColor:"#F7F8FA"
  },

  closingBox: {
    marginTop: 20,
    marginBottom:20,
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',

  },

  closingText: {
    color: '#1565C0',
    fontWeight: '600',
  },

  closingValue: {
    color: '#1565C0',
    fontWeight: '700',
    fontSize: 18,
  },

  textArea: {
    marginTop: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    height: 100,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor:"#F7F8FA"
  },

  saveBtn: {
    marginTop: 24,
    backgroundColor: '#142B5C',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  saveText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});