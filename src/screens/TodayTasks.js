import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const DATA = [
  {
    id: '1',
    title: 'Toilet Cleaning — Block A',
    category: 'Housekeeping',
    location: 'Block A',
    workers: 12,
    time: '09:00 AM',
    status: 'Overdue',
  },
  {
    id: '2',
    title: 'Common Area Sweeping',
    category: 'Housekeeping',
    location: 'Main Lobby',
    workers: 12,
    time: '08:00 AM',
    status: 'Completed',
  },
  {
    id: '3',
    title: 'Waste Bin Collection',
    category: 'Waste Management',
    location: 'All Floors',
    workers: 12,
    time: '11:00 AM',
    status: 'In Progress',
  },
  {
    id: '4',
    title: 'Cafeteria Deep Clean',
    category: 'Deep Cleaning',
    location: 'Cafeteria',
    workers: 12,
    time: '06:00 PM',
    status: 'Pending',
  },
];

const TodayTasks = () => {
        const navigation = useNavigation();
    
  const [activeFilter, setActiveFilter] = useState('All');

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Overdue':
        return {
          border: '#C62828',
          badgeBg: '#FFEBEE',
          text: '#C62828',
        };
      case 'Completed':
        return {
          border: '#2E7D32',
          badgeBg: '#E8F5E9',
          text: '#2E7D32',
        };
      case 'In Progress':
        return {
          border: '#1976D2',
          badgeBg: '#E3F2FD',
          text: '#1976D2',
        };
      default:
        return {
          border: '#BDBDBD',
          badgeBg: '#F5F5F5',
          text: '#757575',
        };
    }
  };

  const TaskCard = ({ item }) => {
    const style = getStatusStyle(item.status);

    return (
      <TouchableOpacity
        onPress={() => {
                            navigation.navigate('DeepClean');
                          
                        }}
      style={[styles.card, { borderLeftColor: style.border }]}>
        <View style={styles.rowBetween}>
          <Text style={styles.title}>{item.title}</Text>

          <View style={[styles.badge, { backgroundColor: style.badgeBg }]}>
            <Text style={[styles.badgeText, { color: style.text }]}>
              {item.status}
            </Text>
          </View>
        </View>

        <Text style={styles.meta}>
          ● {item.category} &nbsp;&nbsp; {item.location}
        </Text>

        <View style={styles.bottomRow}>

<View style={{
    flexDirection:"row"
}}>
              <Image
                              source={require('../images/person.png')} // your icon only
                              style={{
                                width: 15, height: 15,marginTop:3, marginRight:5
                              }}
            
                            />
          <Text style={styles.workers}>
            
            
             {item.workers} workers</Text>
             </View>


<View style={{
    flexDirection:"row"
}}>
              <Image
                              source={require('../images/leave.png')} // your icon only
                              style={{
                                width: 15, height: 15,marginTop:3, marginRight:5
                              }}
            
                            />
          <Text
            style={[
              styles.time,
              item.status === 'Overdue' && { color: '#E53935' },
            ]}
          >
            {item.time}
          </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const filters = ['All', 'Overdue', 'In Progress', 'Pending', 'Completed',];
const filteredData =
  activeFilter === 'All'
    ? DATA
    : DATA.filter(item => item.status === activeFilter);

  return (

    
    <SafeAreaView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Today's Tasks</Text>
          <Text style={styles.subTitle}>Infosys Campus</Text>
        </View>

        <Text style={styles.count}>2/6 done</Text>
      </View>

      {/* PROGRESS BAR */}
      <View style={styles.progressBg}>
        <View style={styles.progressFill} />
      </View>

      {/* SEARCH */}
      {/* <View style={styles.searchContainer}>
  <Image
    source={require('../images/search.png')}
    style={styles.searchIcon}
  />

  <TextInput
    placeholder="Search task, site, or client..."
    placeholderTextColor="#9CA3AF"
    style={styles.searchInput}
  />
</View>
      */}















     <FlatList
  data={filteredData}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <TaskCard item={item} />}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: 20 }}

  ListHeaderComponent={
    <>
      {/* SEARCH */}
      <View style={styles.searchContainer}>
        <Image
          source={require('../images/search.png')}
          style={styles.searchIcon}
        />
        <TextInput
          placeholder="Search task, site, or client..."
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
        />
      </View>

      {/* FILTER */}
      <FlatList
        data={filters}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.filterContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setActiveFilter(item)}
            style={[
              styles.filterBtn,
              activeFilter === item && styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === item && styles.activeFilterText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* spacing */}
      <View style={{ height: 10 }} />
    </>
  }
/>
    </SafeAreaView>
  );
};

export default TodayTasks;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    backgroundColor:Colors.white

  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  subTitle: {
    color: '#757575',
    marginTop: 4,
  },

  count: {
    fontWeight: '700',
    fontSize: 16,
  },

  progressBg: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginTop: 10,
  },

  progressFill: {
    width: '35%',
    height: 4,
    backgroundColor: '#1976D2',
    borderRadius: 4,
  },
searchContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#F1F3F6',
  borderRadius: 14,
  paddingHorizontal: 12,
  marginTop: 15,
},

searchIcon: {
  width: 16,
  height: 16,
  marginRight: 8,
  tintColor: '#9CA3AF', // optional for grey icon
},

searchInput: {
  flex: 1,
  paddingVertical: 12,
  fontSize: 14,
  color: '#111827',
},
  search: {
    marginTop: 15,
    backgroundColor: '#F1F3F6',
    padding: 14,
    borderRadius: 14,
  },


  
  activeFilter: {
    backgroundColor: '#1565C0',
  

  },

  filterText: {
    color: '#757575',
    fontWeight: '500',
  },

  activeFilterText: {
    color: '#fff',
  },

  

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    paddingRight: 10,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },

  meta: {
    marginTop: 6,
    color: '#757575',
    fontSize: 13,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  workers: {
    color: '#757575',
  },

  time: {
    color: '#757575',
    fontWeight: '600',
  },

  filterContainer: {
  paddingVertical: 5,
  paddingLeft: 5,
  paddingRight: 5,
},

filterBtn: {
  paddingHorizontal: 10,
  paddingVertical: 2,   // 🔥 reduce more
height: 28,
  borderRadius: 12,
  marginRight: 8,
  marginTop:20,
  justifyContent: 'center',
  alignItems: 'center',
// marginBottom:-60,
  backgroundColor: Colors.white,

  elevation: 2,
},
card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    marginBottom:14,
    borderLeftWidth: 5,

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
});