import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  Modal,

} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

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
  const navigation = useNavigation();

  const [selectedLeave, setSelectedLeave] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const LeaveCard = ({ item }) => {
    const isApproved = item.status === 'Approved';
    const isRejected = item.status === 'Rejected';
    const isPending = item.status === 'Pending';
    // const isApproved = selectedLeave.status === 'Approved';
    // const isRejected = selectedLeave.status === 'Rejected';
    // const isPending = selectedLeave.status === 'Pending';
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
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => {
          setSelectedLeave(item);
          setModalVisible(true);
        }}
      >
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
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView style={styles.container}>

      {/* 🔹 HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Leave Request</Text>

        <TouchableOpacity style={styles.applyBtn} onPress={() => navigation.navigate('ApplyLeave')}>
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
      {modalVisible && (
        <View style={styles.bottomSheetWrapper}>

          {/* OVERLAY CLICK */}
          <TouchableOpacity
            style={styles.overlay}
            activeOpacity={1}
            onPress={() => setModalVisible(false)}
          />

          {/* SHEET */}
          <View style={styles.bottomSheet}>

            <View style={styles.dragHandle} />

            {selectedLeave && (() => {

              const isApproved = selectedLeave.status === 'Approved';
              const isRejected = selectedLeave.status === 'Rejected';
              const isPending = selectedLeave.status === 'Pending';

              return (
                <>
                  {/* HEADER */}
                  <View style={styles.modalHeader}>
                    <View>
                      <Text style={styles.modalSub}>Leave Request</Text>
                      <Text style={styles.modalTitle}>
                        {selectedLeave.type} · {selectedLeave.date.split('·')[1]}
                      </Text>
                    </View>

                    <View style={{
                      borderWidth: 1,
                      borderColor: selectedLeave.status === 'Approved' ? '#4CAF50' : selectedLeave.status === 'Pending'
                            ? '#FFE082'
                            : '#C62828',
                      backgroundColor: selectedLeave.status === 'Approved' ? "#E8F5E9" : selectedLeave.status === 'Pending'
                            ? '#FFF8E1'
                            : '#FFEBEE',
                      borderRadius: 20,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                    }}>
                      <Text style={{
                        color: selectedLeave.status === 'Approved'
                          ? '#1B5E20'
                          : selectedLeave.status === 'Pending'
                            ? '#E65100'
                            : '#C62828', // Default for Rejected or other statuses
                        fontWeight: '600',
                      }}>
                        {selectedLeave.status}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  {/* DATE */}
                  <View style={styles.row}>
                    <View style={styles.box}>
                      <Text style={styles.label}>FROM</Text>
                      <Text style={styles.value}>15 Mar 2026</Text>
                    </View>

                    <View style={styles.box}>
                      <Text style={styles.label}>TO</Text>
                      <Text style={styles.value}>16 Mar 2026</Text>
                    </View>
                  </View>

                  {/* REASON */}
                  <View style={styles.boxFull}>
                    <Text style={styles.label}>REASON</Text>
                    <Text style={styles.value}>Personal work</Text>
                  </View>

                  {/* APPROVED */}



                  {!isPending
                    ?

                    <>
                      <View style={{

                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: isApproved ? '#E8F5E9' : '#FFEBEE',
                        borderWidth: 1,
                        borderColor: isApproved ? '#4CAF50' : '#FFCDD2',
                        padding: 14,
                        borderRadius: 12,
                        marginTop: 16,
                      }}>
                        <View style={[styles.approvedIcon, {
                          backgroundColor: isApproved ? '#2E7D32' : '#C62828',
                        }]}>
                          {/* <Text style={{ color: '#fff' }}>👤</Text> */}
                          <Image
                            source={require('../images/approved.png')} // your icon only
                            style={{
                              width: 18, height: 18,
                            }}
                            tintColor={Colors.white}
                          />
                        </View>

                        <View>
                          {
                            selectedLeave.status === 'Approved' ? (
                              <Text style={{
                                fontSize: 12,
                                color: '#2E7D32',
                                fontWeight: '600',
                              }}>Approved by</Text>
                            ) : (
                              <Text style={{
                                fontSize: 12,
                                color: '#C62828',
                                fontWeight: '600',
                              }}>Rejected by</Text>
                            )
                          }


                          <Text style={styles.approvedName}>Priya Nair</Text>
                          <Text style={styles.approvedDate}>on 11 Mar 2026</Text>
                        </View>
                      </View>




                      {
                        selectedLeave.status != 'Approved' ?
                          <View style={{

                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: selectedLeave.status === 'Approved' ? '#E8F5E9' : '#FFEBEE',
                            borderWidth: 1,
                            borderColor: selectedLeave.status === 'Approved' ? '#4CAF50' : '#FFCDD2',
                            padding: 14,
                            borderRadius: 12,
                            marginTop: 16,
                          }}>


                            <View>
                              {
                                selectedLeave.status === 'Approved' ? (
                                  <Text style={{
                                    fontSize: 12,
                                    color: '#2E7D32',
                                    fontWeight: '600',
                                  }}>Approved by</Text>
                                ) : (
                                  <Text style={{
                                    fontSize: 12,
                                    color: '#C62828',
                                    fontWeight: '600',
                                  }}>REASON FOR REJECTION</Text>
                                )
                              }


                              <Text style={{
                                fontSize: 15,
                                fontWeight: '400',
                                color: '#C62828',


                              }}>Critical project delivery scheduled for that period</Text>
                            </View>
                          </View>
                          : null
                      }
                    </>
                    :
                    null}



                  <View style={{
                    flexDirection: "row", justifyContent: "space-between"
                  }}>
                    <Text style={styles.appliedDate}>
                      Applied on 10 Mar 2026
                    </Text>
                    {isPending &&
                      <Text style={styles.appliedDate}>
                        Awaiting review
                      </Text>
                    }
                  </View>

                  {isPending && (
                    <TouchableOpacity
                      onPress={() => {
                        setModalVisible(false)
                      }}
                      style={styles.cancelBtn}>
                      <Text style={styles.cancelText}>Cancel Request</Text>
                    </TouchableOpacity>
                  )}

                </>
              );
            })()}
          </View>
        </View>
      )}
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
    marginTop: 10,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  title: {
    fontSize: 20,
    marginTop: 10,
    fontWeight: '700',
    color: '#111827',
  },

  applyBtn: {
    marginTop: 10,
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },

  applyText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14
  },

  section: {
    marginTop: 16,
    marginHorizontal: 16,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.grey,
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
    flexDirection: "row",
    marginTop: 12,

    backgroundColor: '#F3F4F6',
    padding: 10,
    borderRadius: 10,
  },

  infoText: {
    fontSize: 13,
    color: '#374151',
    marginLeft: 5
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 16,
  },

  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    borderRadius: 2,
    marginBottom: 10,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  modalSub: {
    fontSize: 12,
    color: '#777',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },

  approvedBadge: {
    borderWidth: 1,
    borderColor: '#4CAF50',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  approvedText: {
    color: '#2E7D32',
    fontWeight: '600',
  },

  row: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
  },

  box: {
    width: '48%',
    backgroundColor: '#F3F4F6',
    padding: 14,
    borderRadius: 12,
  },

  boxFull: {
    marginTop: 14,
    backgroundColor: '#F3F4F6',
    padding: 14,
    borderRadius: 12,
  },

  label: {
    fontSize: 12,
    color: '#777',
  },

  value: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
  },

  approvedCard: {

  },

  approvedIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  approvedBy: {

  },

  approvedName: {
    fontSize: 15,
    fontWeight: '700',
  },

  approvedDate: {
    fontSize: 12,
    color: '#777',
  },

  appliedDate: {
    marginTop: 12,
    fontSize: 12,
    color: '#777',
  },
  bottomSheetWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },

  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 16,
    paddingBottom: 30,
  },
  cancelBtn: {
    marginTop: 20,
    borderWidth: 1.5,
    borderColor: '#E53935',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  cancelText: {
    color: '#E53935',
    fontWeight: '700',
    fontSize: 16,
  },
});