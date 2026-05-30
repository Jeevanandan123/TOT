import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Image,
    FlatList,
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const STOCK_DATA = [
    {
        id: '1',
        name: 'Floor Cleaner',
        category: 'Chemicals',
        opening: 3,
        used: 1,
        closing: 2,
        unit: 'litres',
        status: 'LOW',
    },
    {
        id: '2',
        name: 'Toilet Cleaner',
        category: 'Chemicals',
        opening: 8,
        used: 2,
        closing: 6,
        unit: 'litres',
        status: 'ADEQUATE',
    },
    {
        id: '3',
        name: 'Dustbin Liners (Large)',
        category: 'Disposables',
        opening: 50,
        used: 20,
        closing: 30,
        unit: 'pieces',
        status: 'ADEQUATE',
    },
    {
        id: '4',
        name: 'Glass Cleaner',
        category: 'Chemicals',
        opening: 2,
        used: 2,
        closing: 0,
        unit: 'litres',
        status: 'OUT',
    },
];

const SiteStock = () => {
       const navigation = useNavigation();
     
    
    const [filter, setFilter] = useState('ALL');

    const filteredData = STOCK_DATA.filter(item => {
        if (filter === 'LOW') return item.status === 'LOW';
        if (filter === 'OUT') return item.status === 'OUT';
        return true;
    });

    const getBorderColor = (status) => {
        if (status === 'LOW') return '#F57C00';
        if (status === 'OUT') return '#C62828';
        return '#2E7D32';
    };

    const getBadge = (status) => {
        if (status === 'LOW') {
            return { bg: '#FFF3E0', text: 'Low Stock', color: '#EF6C00' };
        }
        if (status === 'OUT') {
            return { bg: '#FFEBEE', text: 'Out of Stock', color: '#C62828' };
        }
        return { bg: '#E8F5E9', text: 'Adequate', color: '#2E7D32' };
    };
    const renderStat = (label, value, unit, highlight = false) => (
        <View style={[styles.statBox, highlight && styles.closingBox]}>
            <Text style={styles.statLabel}>{label}</Text>
            <Text style={[styles.statValue, highlight && { color: '#1565C0' }]}>
                {value}
            </Text>
            <Text style={styles.statUnit}>{unit}</Text>
        </View>
    );


    const renderCard = ({ item }) => {
        const badge = getBadge(item.status);

        return (
            <TouchableOpacity 
            
            onPress={()=>{
           navigation.navigate('EntryStock')
            }}
            style={[styles.card, { borderLeftColor: getBorderColor(item.status) }]}>

                {/* TOP */}
                <View style={styles.rowBetween}>
                    <View style={styles.row}>
                        <View style={styles.iconBox}>
                            <Image source={require('../images/ruby.png')} style={styles.icon} />
                        </View>

                        <View>
                            <Text style={styles.title}>{item.name}</Text>
                            <Text style={styles.sub}>{item.category}</Text>
                        </View>
                    </View>

                    <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                        <Text style={{ color: badge.color, fontWeight: '600',
                            marginTop:5
                         }}>
                            {badge.text}
                        </Text>
                    </View>
                </View>

                {/* STATS */}
                <View style={styles.statsRow}>
                    {renderStat('OPENING', item.opening, item.unit)}
                    {renderStat('USED', item.used, item.unit)}
                    {renderStat('CLOSING', item.closing, item.unit, true)}
                </View>

                {/* BUTTON */}
                <TouchableOpacity style={styles.entryBtn}>
                    <Text style={{ fontWeight: '600' }}>Entry</Text>
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* HEADER */}
            <View style={{ padding: 16, backgroundColor: Colors.white, marginBottom: 10 }}>
                <Text style={styles.header}>Site Stock</Text>
                <Text style={styles.subHeader}>Infosys Campus · 9 Mar 2026</Text>

                {/* BADGES */}
                <View style={styles.topBadges}>
                    <View style={[styles.topBadge, { backgroundColor: '#FFF3E0', 
                    borderColor:"#FFE0B2",
                    borderWidth:1,
                        flexDirection: "row", alignItems: "center" }]}>

                        <Image
                            source={require('../images/Icon-2.png')} // your icon only
                            style={{
                                width: 15, height: 15, marginRight: 5
                            }}

                        />
                        <Text style={{ color: '#EF6C00', fontWeight: "600" }}>2 Low Stock</Text>
                    </View>

                    <View style={[styles.topBadge, { backgroundColor: '#FFEBEE', 
                         borderColor:"#FFCDD2",
                    borderWidth:1,
                     
                        flexDirection: "row", alignItems: "center" }]}>

                        <Image
                            source={require('../images/cross.png')} // your icon only
                            style={{
                                width: 15, height: 15, marginRight: 5
                            }}

                        />
                        <Text style={{ color: '#C62828' }}>1 Out of Stock</Text>
                    </View>
                </View>

                {/* FILTERS */}
                <View style={styles.filterRow}>
                    {['ALL', 'LOW', 'OUT'].map(f => (
                        <TouchableOpacity
                            key={f}
                            onPress={() => setFilter(f)}
                            style={[
                                styles.filterBtn,
                                filter === f && styles.activeFilter
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    filter === f && { color: '#fff', }
                                ]}
                            >
                                {f === 'ALL' ? 'All' : f === 'LOW' ? 'Low Stock' : 'Out of Stock'}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* LIST */}
            <FlatList
                data={filteredData}
                keyExtractor={(item) => item.id}
                renderItem={renderCard}
                contentContainerStyle={{ paddingHorizontal: 16 }}
            />

        </SafeAreaView>
    );
};

export default SiteStock;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },

    header: {
        fontSize: 20,
        fontWeight: '700',
        marginTop: 20
    },

    subHeader: {
        color: '#777',
        marginTop: 4,
    },

    topBadges: {
        flexDirection: 'row',
        marginTop: 10,
    },

    topBadge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 8,
    },

    filterRow: {
        flexDirection: 'row',
        marginTop: 12,
    },

    filterBtn: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#eee',
        marginRight: 8,
    },

    activeFilter: {
        backgroundColor: '#142B5C',
    },

    filterText: {
        fontWeight: '600',
        color: '#444',
   
    },

    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        borderLeftWidth: 5,
        elevation: 2,
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    iconBox: {
        width: 40,
        height: 40,
        backgroundColor: '#E3F2FD',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },

    icon: {
        width: 20,
        height: 20,
    },

    title: {
        fontSize: 16,
        fontWeight: '700',
    },

    sub: {
        color: '#777',
    },

    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },

    statsRow: {
        flexDirection: 'row',
        marginTop: 12,
        justifyContent: 'space-between',
    },

    statBox: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        marginHorizontal: 4,
        borderRadius: 12,
        padding: 10,
        alignItems: 'center',
    },

    closingBox: {
        backgroundColor: '#E3F2FD',
    },

    statLabel: {
        fontSize: 11,
        color: '#777',
    },

    statValue: {
        fontSize: 16,
        fontWeight: '700',
    },

    statUnit: {
        fontSize: 10,
        color: '#777',
    },

    entryBtn: {
        width:"35%",
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#E8E8E8',
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        backgroundColor:"#F7F8FA"
    },
});