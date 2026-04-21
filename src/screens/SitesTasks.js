import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const DATA = [
  {
    id: '1',
    company: 'Infosys Ltd',
    city: 'Coimbatore',
    workers: 20,
    total: 0,
    pending: 0,
    completed: 0,
    status: 'NA',
  },
  {
    id: '2',
    company: 'Wipro Technologies',
    city: 'Coimbatore',
    workers: 20,
    total: 10,
    pending: 2,
    completed: 8,
    status: 'Allocated',
  },
  {
    id: '3',
    company: 'Embassy Group',
    city: 'Coimbatore',
    workers: 20,
    total: 0,
    pending: 0,
    completed: 0,
    status: 'NA',
  },
  {
    id: '4',
    company: 'KPMG India',
    city: 'Coimbatore',
    workers: 20,
    total: 0,
    pending: 0,
    completed: 0,
    status: 'NA',
  },
];

const SitesTasks = () => {
    const navigation = useNavigation();

  const renderItem = ({ item }) => {
    const progress =
      item.total > 0 ? item.completed / item.total : 0;

    const isAllocated = item.status === 'Allocated';

    return (
      <TouchableOpacity
        onPress={() => {
                            navigation.navigate('TodayTasks');
                          
                        }}
        style={[
          styles.card,
          {
            borderLeftColor: isAllocated ? '#1B5E20' : Colors.lightGrey,
          },
        ]}
      >
        {/* HEADER */}
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.company}>{item.company}</Text>
            <Text style={styles.city}>{item.city}</Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: isAllocated ? '#E8F5E9' : '#E0E0E0',
              },
            ]}
          >
            <Text
              style={{
                color: isAllocated ? '#2E7D32' : '#666',
                fontWeight: '600',marginTop:5
              }}
            >
              {item.status}
            </Text>
          </View>
        </View>

        {/* STATS */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{item.workers}</Text>
            <Text style={styles.statLabel}>Workers</Text>
          </View>

          <View style={styles.stat}>
            <Text style={[styles.statValue, { color: '#1976D2' }]}>
              {item.total}
            </Text>
            <Text style={[styles.statLabel, { color: '#1976D2' }]}>
              Total Task
            </Text>
          </View>

          <View style={styles.stat}>
            <Text style={[styles.statValue, { color: '#FB8C00' }]}>
              {item.pending}
            </Text>
            <Text style={[styles.statLabel, { color: '#FB8C00' }]}>
              Pending
            </Text>
          </View>

          <View style={styles.stat}>
            <Text style={[styles.statValue, { color: '#2E7D32' }]}>
              {item.completed}
            </Text>
            <Text style={[styles.statLabel, { color: '#43A047' }]}>
              Completed
            </Text>
          </View>
        </View>

        {/* PROGRESS */}
        <View style={styles.progressRow}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%` },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            {item.completed}/{item.total}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      {/* <View style={styles.header}>
        <Text style={styles.title}>Sites Tasks</Text>

        <View style={styles.assignedBadge}>
          <Text style={styles.assignedText}>6 Assigned</Text>
        </View>
      </View> */}
 <View style={styles.header}>
          <Text style={styles.headerTitle}>Sites Tasks</Text>

          <View style={styles.gpsBox}>
            {/* 👉 replace with your GPS icon */}
             <Image
                  source={require('../images/bag.png')} // your icon only
                  style={{
                    width: 15, height: 15,marginTop:3,marginLeft:3,marginRight:3
                  }}

                />
            <Text style={styles.gpsText}>6 Assigned</Text>
          </View>
        </View>
        <View style={styles.divider} />
        
      {/* DATE */}
      <Text style={styles.date}>
        TODAY — MON, 9 MAR 2026
      </Text>

      {/* LIST */}
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default SitesTasks;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },


  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: Colors.white,
    // marginTop: 10
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.black,
     marginTop: 10
  },

  gpsBox: {
    flexDirection:"row",
    borderWidth: 1,
    borderColor: "#90CAF9",
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 20,
    backgroundColor:'#E3F2FD',
     marginTop: 10
  },

  gpsText: {
    color: Colors.lightBlue,
    fontWeight: '600',
  },
divider: {
    height: 1,
    backgroundColor: Colors.grey, // was #E5E5E5
    opacity: 0.3,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
  },

  assignedBadge: {
    borderWidth: 1,
    borderColor: '#90CAF9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  assignedText: {
    color: '#1976D2',
    fontWeight: '600',
  },

  date: {
    marginHorizontal: 16,
    marginTop:20,
    marginBottom: 10,
    color: '#888',
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#fff',
    // marginHorizontal: 16,
    marginLeft:20,
    marginRight:20,
    marginTop: 12,
    padding: 15,
    borderRadius: 18,
    borderLeftWidth: 5,

    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  company: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },

  city: {
    fontSize: 14,
    color: '#1976D2',
    marginTop: 4,
    fontWeight: '500',

  },

  statusBadge: {
    // paddingHorizontal: 12,
    // paddingVertical: 6,
    borderRadius: 20,
    padding:7
  
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  stat: {
    alignItems: 'center',
  },

  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#444',
  },

  statLabel: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
    fontWeight: '600',

  },

  progressRow: {
    // marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: 6,
    backgroundColor: '#1976D2',
  },

  progressText: {
    marginLeft: 10,
    color: '#666',
    fontWeight: '600',
  },
});