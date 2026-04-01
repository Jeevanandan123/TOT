import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Image
} from 'react-native';
import { Colors } from '../assets/colors';
import { useNavigation } from '@react-navigation/native';

const ForgotPassword = () => {
    // 🔥 STATE
    const navigation = useNavigation();
    const [employeeId, setEmployeeId] = useState('');
    const [employeeName, setEmployeeName] = useState('');
    const [role, setRole] = useState('');
    const [mobile, setMobile] = useState('');
    const [reason, setReason] = useState('');

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}>
            <SafeAreaView style={styles.container}>
                <ScrollView showsVerticalScrollIndicator={false}>

                    {/* 🔹 HEADER */}
                    <View style={{}}>
                        {/* <Text style={styles.back}>‹</Text> */}
                        <TouchableOpacity
                            // style={styles.back}
                            style={styles.header}
                            onPress={() => {
                                navigation.goBack();
                            }}
                        >


                            <Image
                                source={require('../images/back.png')} // your icon only
                                style={{
                                    width: 25, height: 25, marginTop: 10, marginRight: 10,
                                }}

                            />
                            <Text style={styles.title}>Forgot Password</Text>
                        </TouchableOpacity>

                    </View>

                    {/* 🔹 ICON */}
                    <View style={styles.iconBox}>
                        {/* 👉 replace with your image */}
                        {/* <Text style={styles.icon}>🔒</Text>
                         */}
                        <Image
                            source={require('../images/lock1.png')} // your icon only
                            style={{
                                width: 33, height: 33,
                            }}

                        />
                    </View>

                    {/* 🔹 TITLE */}
                    <Text style={styles.mainTitle}>Contact HR or Admin</Text>

                    <Text style={styles.subtitle}>
                        Self-service password reset is not available. Please contact your HR or Admin to reset your password.
                    </Text>

                    {/* 🔹 FORM */}

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Employee ID</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="TOT-WC-0042"
                            value={employeeId}
                            onChangeText={setEmployeeId}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Employee Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ram Kumar"
                            value={employeeName}
                            onChangeText={setEmployeeName}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Role</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Supervisor"
                            value={role}
                            onChangeText={setRole}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Mobile Number</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="+91 98745 63210"
                            value={mobile}
                            onChangeText={setMobile}
                            keyboardType="phone-pad"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Reason</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Update Password"
                            value={reason}
                            onChangeText={setReason}
                        />
                    </View>

                    {/* 🔹 BUTTON */}
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>Send Request</Text>
                    </TouchableOpacity>

                </ScrollView>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
};

export default ForgotPassword;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: Colors.white,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },

    back: {
        fontSize: 22,
        marginRight: 10,

    },

    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginTop: 10,
    },

    iconBox: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: '#E3F2FD',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 20,
    },

    icon: {
        fontSize: 36,
    },

    mainTitle: {
        textAlign: 'center',
        marginTop: 16,
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },

    subtitle: {
        textAlign: 'center',
        marginHorizontal: 24,
        marginTop: 10,
        fontSize: 14,
        color: '#6B7280',
        lineHeight: 20,
    },

    inputContainer: {
        marginHorizontal: 20,
        marginTop: 14,

    },

    label: {
        fontSize: 14,
        color: Colors.black,
        marginBottom: 8,
        fontWeight: '600',
    },

    input: {
        backgroundColor: Colors.white,
        borderRadius: 8,
        padding: 14,
        borderWidth: 1,
        borderColor: Colors.grey,
        fontSize: 14,
        color: '#111827',
    },

    button: {
        backgroundColor: Colors.primary,
        margin: 20,
        padding: 16,
        borderRadius: 14,
        alignItems: 'center',

        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
    },

    buttonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
});