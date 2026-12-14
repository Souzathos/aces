
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

type Props = {
  navigation: any;
};

export default function AppointmentsScreen({ navigation }: Props) {

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      room: '09',
      date: '24/02',
      status: 'Consulta Marcada',
      location: 'UBS Scharlau',
      time: '17:00',
      doctor: 'Dr. Fulano de Tal',
    },
    {
      id: 2,
      room: '09',
      date: '24/02',
      status: 'Consulta Remarcada',
      location: 'UBS Scharlau',
      time: '14:30',
      doctor: 'Dr. Fulano de Tal',
    },
  ]);

  function cancelAppointment(id: number) {
    Alert.alert(
      'Cancelar consulta',
      'Deseja realmente cancelar esta consulta?',
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Sim, cancelar',
          onPress: () => {
            setAppointments(
              appointments.filter((appointment) => appointment.id !== id)
            );
          },
        },
      ]
    );
  }

  function rescheduleAppointment() {
    Alert.alert(
      'Remarcar consulta',
      'Você poderá escolher uma nova data e horário.'
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <TouchableOpacity
          onPress={() => Alert.alert('Menu', 'Menu do aplicativo')}
        >
          <Ionicons name="menu-outline" size={36} color="#000" />
        </TouchableOpacity>

      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* Schedule button */}
        <TouchableOpacity
          style={styles.scheduleButton}
          onPress={() => navigation.navigate('AppointmentBooking')}
        >
          <Ionicons name="add" size={25} color="#FFFFFF" />

          <Text style={styles.buttonText}>
            Agendar consulta
          </Text>
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>
          Consultas
        </Text>

        <View style={styles.divider} />

        {/* Appointment list */}
        {appointments.map((appointment) => (

          <View style={styles.card} key={appointment.id}>

            <View style={styles.topInfo}>
              <Text style={styles.smallText}>
                Sala: {appointment.room}
              </Text>

              <Text style={styles.smallText}>
                {appointment.date}
              </Text>
            </View>

            <Text style={styles.appointmentStatus}>
              {appointment.status}
            </Text>

            <View style={styles.details}>
              <Text style={styles.detailsText}>
                <Text style={styles.bold}>Local: </Text>
                {appointment.location}
              </Text>

              <Text style={styles.detailsText}>
                <Text style={styles.bold}>Horário: </Text>
                {appointment.time}
              </Text>

              <Text style={styles.detailsText}>
                <Text style={styles.bold}>Médico: </Text>
                {appointment.doctor}
              </Text>
            </View>

            {/* Card actions */}
            <View style={styles.cardButtons}>

              <TouchableOpacity onPress={rescheduleAppointment}>
                <Text style={styles.rescheduleButton}>
                  Remarcar consulta
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => cancelAppointment(appointment.id)}
              >
                <Text style={styles.cancelButton}>
                  Cancelar
                </Text>
              </TouchableOpacity>

            </View>

          </View>

        ))}

      </ScrollView>

      {/* Bottom navigation */}
      <View style={styles.bottomNavigation}>

        <TouchableOpacity>
          <Ionicons name="home-outline" size={29} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons
            name="calendar-number-outline"
            size={29}
            color="#000"
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="person-outline" size={29} color="#000" />
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 15,
  },

  logo: {
    width: 105,
    height: 55,
  },

  content: {
    paddingHorizontal: 18,
    paddingBottom: 20,
  },

  scheduleButton: {
    backgroundColor: '#19A99E',
    height: 48,
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 25,
    gap: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  title: {
    color: '#777777',
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 3,
  },

  divider: {
    height: 1,
    backgroundColor: '#999999',
    marginHorizontal: 10,
    marginBottom: 13,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    padding: 11,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },

  topInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  smallText: {
    fontSize: 10,
    color: '#333333',
  },

  appointmentStatus: {
    color: '#07877F',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 1,
    marginBottom: 12,
  },

  details: {
    marginBottom: 12,
  },

  detailsText: {
    color: '#222222',
    fontSize: 11,
    lineHeight: 14,
  },

  bold: {
    fontWeight: 'bold',
  },

  cardButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  rescheduleButton: {
    color: '#18A99E',
    fontSize: 11,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },

  cancelButton: {
    color: '#FF4545',
    fontSize: 11,
    textDecorationLine: 'underline',
  },

  bottomNavigation: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginHorizontal: 18,
    marginBottom: 5,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#EEEEEE',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -1,
    },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 4,
  },

});
