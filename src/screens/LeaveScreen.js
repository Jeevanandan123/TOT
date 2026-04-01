import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image
} from 'react-native';
import { Colors } from '../assets/colors';

const DATA = [
  {
    id: '1',
    type: 'CL Leave',
    date: '15 Mar 2026 — 16 Mar 2026 · 2d',
    status: 'Approved',
    info: 'Approved by Priya Nair · 11 Mar 2026',
  },
  {
    id: '2',
    type: 'SL Leave',
    date: '05 Feb 2026 — 06 Feb 2026 · 2d',
    status: 'Approved',
    info: 'Approved by Suresh Babu · 04 Feb 2026',
  },
  {
    id: '3',
    type: 'EL Leave',
    date: '20 Jan 2026 — 24 Jan 2026 · 5d',
    status: 'Rejected',
    info: 'Rejected by Priya Nair · 16 Jan 2026',
  },
  {
    id: '4',
    type: 'CL Leave',
    date: '25 Mar 2026 — 25 Mar 2026 · 1d',
    status: 'Pending',
    info: 'Awaiting approval from manager',
  },
];

const LeaveScreen = () => {
    const LeaveCard = ({ item }) => {
  const isApproved = item.status === 'Approved';
  const isRejected = item.status === 'Rejected';
  const isPending = item.status === 'Pending';

  const borderColor = isApproved
     ? '#A5D6A7'
    : isRejected
    ? '#FFCDD2'
    : '#FFE082';

  const badgeBg = isApproved
    ? '#E8F5E9'
    : isRejected
    ? '#FFEBEE'
    : '#FFF8E1';

  const badgeText = isApproved
    ? '#1B5E20'
    : isRejected
    ? '#C62828'
    : '#E65100';

  return (
    <View style={[styles.card, { borderLeftColor: borderColor }]}>
      
      {/* HEADER */}
      <View style={styles.rowBetween}>
        <Text style={styles.leaveType}>{item.type}</Text>

        <View style={[styles.badge, { backgroundColor: badgeBg }]}>
          <Text style={[styles.badgeText, { color: badgeText }]}>
            {item.status}
          </Text>
        </View>
      </View>

      {/* DATE */}
      <Text style={styles.date}>{item.date}</Text>

      {/* INFO */}
      <View style={styles.infoBox}>
         <Image
                        source={require('../images/approved.png')} // your icon only
                        style={{
                          width: 18, height: 18,
                        }}
        
                      />
        <Text style={styles.infoText}>{item.info}</Text>
      </View>

    </View>
  );
};
  return (
    <SafeAreaView style={styles.container}>
      
      {/* 🔹 HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Leave Request</Text>

        <TouchableOpacity style={styles.applyBtn}>
          <Text style={styles.applyText}>+ Apply</Text>
        </TouchableOpacity>
      </View>
      <View style={
        {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
        }
      } />

      {/* 🔹 SECTION */}
      <Text style={styles.section}>MY REQUESTS</Text>

      {/* 🔹 LIST */}
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LeaveCard item={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default LeaveScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  title: {
    fontSize: 20,
    marginTop:10,
    fontWeight: '700',
    color: '#111827',
  },

  applyBtn: {
    marginTop:10,
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },

  applyText: {
    color: '#fff',
    fontWeight: '600',
    fontSize:14
  },

  section: {
    marginTop: 16,
    marginHorizontal: 16,
    fontSize: 14,
    fontWeight: '700',
    color:Colors.grey,
  },

  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    borderLeftWidth: 4,

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leaveType: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },

  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },

  date: {
    marginTop: 6,
    fontSize: 13,
    color: '#6B7280',
  },

  infoBox: {
    flexDirection:"row",
    marginTop: 12,
  
    backgroundColor: '#F3F4F6',
    padding: 10,
    borderRadius: 10,
  },

  infoText: {
    fontSize: 13,
    color: '#374151',
    marginLeft:5
  },
});