import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Button,
  Alert
} from 'react-native';
import { MaterialIcons, FontAwesome5, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ setFormOpen }) => {
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>
          Dynamic <Text style={styles.highlight}>QR</Text> Tools
        </Text>

        <View style={styles.toolsContainer}>
          {/* Cột trái */}
          <View style={styles.toolsColumn}>
            {/* Thẻ lớn trên cùng */}
            <TouchableOpacity
              style={[styles.toolCard, styles.largeCard]}
              onPress={() => setFormOpen('gen-qr')}
            >
              <View style={styles.toolContent}>
                <View style={styles.toolTitle}>
                  <View style={styles.titleLeft}>
                    <MaterialIcons name="text-fields" size={20} color="white" />
                    <Text style={styles.titleText}>URL/LINK, Text, Phone Number</Text>
                  </View>
                  <MaterialCommunityIcons name="qrcode-scan" size={20} color="white" />
                </View>
              </View>
            </TouchableOpacity>

            {/* 2 thẻ nhỏ bên dưới */}
            <View style={styles.smallCardsRow}>
              <TouchableOpacity
                style={[styles.toolCard, styles.smallCard]}
                onPress={() => setFormOpen('qr-private')}
              >
                <View style={styles.toolContent}>
                  <View style={styles.toolTitle}>
                    <View style={styles.titleLeft}>
                      <Feather name="lock" size={18} color="white" />
                      <Text style={styles.titleText}>Private QR</Text>
                    </View>
                    <View style={styles.badgeContainer}>
                      <Text style={styles.newBadge}>New!</Text>
                      <FontAwesome5 name="crown" size={16} color="yellow" />
                    </View>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.toolCard, styles.smallCard]}
                onPress={() => setFormOpen('qr-wifi')}
              >
                <View style={styles.toolContent}>
                  <View style={styles.toolTitle}>
                    <View style={styles.titleLeft}>
                      <Feather name="wifi" size={18} color="white" />
                      <Text style={styles.titleText}>Wifi</Text>
                    </View>
                    <MaterialCommunityIcons name="qrcode-scan" size={20} color="white" />
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            {/* Thẻ lớn có hình ảnh */}
            <TouchableOpacity
              style={[styles.toolCard, styles.largeCard]}
              onPress={() => setFormOpen('qr-multi-gen')}
            >
              <View style={styles.toolContent}>
                <View style={styles.toolTitle}>
                  <View style={styles.titleLeft}>
                    <MaterialIcons name="text-fields" size={20} color="white" />
                    <Text style={styles.titleText}>Multi-Gen QR code</Text>
                  </View>
                  <MaterialCommunityIcons name="qrcode-scan" size={20} color="white" />
                </View>
                <Image
                  source={require('../../assets/images/gen-multi-qr-alex.png')}
                  style={styles.cardImage}
                />
              </View>
            </TouchableOpacity>
          </View>

          {/* Cột phải */}
          <View style={styles.toolsColumn}>
            {/* Thẻ lớn có hình ảnh */}
            <TouchableOpacity
              style={[styles.toolCard, styles.largeCard]}
              onPress={() => setFormOpen('scan-qr')}
            >
              <View style={styles.toolContent}>
                <View style={styles.toolTitle}>
                  <View style={styles.titleLeft}>
                    <MaterialCommunityIcons name="qrcode-scan" size={20} color="white" />
                    <Text style={styles.titleText}>QR Scan & Security Diagnostics</Text>
                  </View>
                  <View style={styles.badgeContainer}>
                    <Text style={styles.newBadge}>New!</Text>
                    <Feather name="mouse-pointer" size={18} color="white" />
                  </View>
                </View>
                <Image
                  source={require('../../assets/images/scan-qr-alex.png')}
                  style={styles.cardImage}
                />
              </View>
            </TouchableOpacity>

            {/* 3 thẻ nhỏ bên dưới */}
            <View style={styles.threeCardsRow}>
              <TouchableOpacity style={[styles.toolCard, styles.threeSmallCard]}>
                <View style={styles.toolContent}>
                  <View style={styles.toolTitle}>
                    <View style={styles.titleLeft}>
                      <Feather name="user" size={18} color="white" />
                      <Text style={styles.titleText}>vCard</Text>
                    </View>
                    <Feather name="mouse-pointer" size={18} color="white" />
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.toolCard, styles.threeSmallCard]}>
                <View style={styles.toolContent}>
                  <View style={styles.toolTitle}>
                    <View style={styles.titleLeft}>
                      <Feather name="mail" size={18} color="white" />
                      <Text style={styles.titleText}>Email</Text>
                    </View>
                    <Feather name="mouse-pointer" size={18} color="white" />
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.toolCard, styles.threeSmallCard]}
                onPress={() => setFormOpen('qr-map')}
              >
                <View style={styles.toolContent}>
                  <View style={styles.toolTitle}>
                    <View style={styles.titleLeft}>
                      <MaterialCommunityIcons name="map-marker" size={18} color="white" />
                      <Text style={styles.titleText}>Map</Text>
                    </View>
                    <Feather name="mouse-pointer" size={18} color="white" />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(23, 23, 23, 1)',
    padding: 16,
  },
  title: {
    color: 'white',
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'normal',
    marginVertical: 20,
  },
  highlight: {
    color: 'rgba(183, 77, 77, 1)',
    fontWeight: 'bold',
  },
  toolsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  toolsColumn: {
    flex: 1,
    gap: 10,
  },
  toolCard: {
    backgroundColor: 'rgba(40, 40, 40, 1)',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  largeCard: {
    minHeight: 120,
  },
  smallCard: {
    flex: 1,
    minHeight: 80,
  },
  threeSmallCard: {
    flex: 1,
    minHeight: 70,
  },
  smallCardsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  threeCardsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  toolContent: {
    flex: 1,
  },
  toolTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  titleText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  newBadge: {
    color: 'yellow',
    fontSize: 10,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 0, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  cardImage: {
    width: '90%',
    height: 60,
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 8,
  },
});

export default HomeScreen;