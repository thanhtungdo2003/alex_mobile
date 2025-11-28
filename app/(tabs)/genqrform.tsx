import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Switch
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const GenQRForm = ({ onGenerateQR, onClose }) => {
  const [qrType, setQrType] = useState('url');
  const [qrData, setQrData] = useState({
    url: '',
    text: '',
    phone: '',
    ssid: '',
    password: '',
    encryption: 'WPA',
    hidden: false
  });

  const generateQR = () => {
    let data = '';
    
    switch(qrType) {
      case 'url':
        data = qrData.url;
        break;
      case 'text':
        data = qrData.text;
        break;
      case 'phone':
        data = `tel:${qrData.phone}`;
        break;
      case 'wifi':
        data = `WIFI:S:${qrData.ssid};T:${qrData.encryption};P:${qrData.password};H:${qrData.hidden};;`;
        break;
    }

    if (!data.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập thông tin');
      return;
    }

    onGenerateQR(data, qrType);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Tạo mã QR</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {/* Chọn loại QR */}
        <View style={styles.typeSelector}>
          <Text style={styles.sectionTitle}>Loại mã QR</Text>
          <View style={styles.typeButtons}>
            <TouchableOpacity 
              style={[styles.typeButton, qrType === 'url' && styles.typeButtonActive]}
              onPress={() => setQrType('url')}
            >
              <Text style={[styles.typeButtonText, qrType === 'url' && styles.typeButtonTextActive]}>
                URL
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.typeButton, qrType === 'text' && styles.typeButtonActive]}
              onPress={() => setQrType('text')}
            >
              <Text style={[styles.typeButtonText, qrType === 'text' && styles.typeButtonTextActive]}>
                Text
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.typeButton, qrType === 'phone' && styles.typeButtonActive]}
              onPress={() => setQrType('phone')}
            >
              <Text style={[styles.typeButtonText, qrType === 'phone' && styles.typeButtonTextActive]}>
                Phone
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.typeButton, qrType === 'wifi' && styles.typeButtonActive]}
              onPress={() => setQrType('wifi')}
            >
              <Text style={[styles.typeButtonText, qrType === 'wifi' && styles.typeButtonTextActive]}>
                WiFi
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Form nhập liệu */}
        <View style={styles.form}>
          {qrType === 'url' && (
            <>
              <Text style={styles.label}>URL Website</Text>
              <TextInput
                style={styles.input}
                placeholder="https://example.com"
                placeholderTextColor="#666"
                value={qrData.url}
                onChangeText={(text) => setQrData({...qrData, url: text})}
                keyboardType="url"
                autoCapitalize="none"
              />
            </>
          )}

          {qrType === 'text' && (
            <>
              <Text style={styles.label}>Văn bản</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Nhập văn bản của bạn..."
                placeholderTextColor="#666"
                value={qrData.text}
                onChangeText={(text) => setQrData({...qrData, text: text})}
                multiline
                numberOfLines={4}
              />
            </>
          )}

          {qrType === 'phone' && (
            <>
              <Text style={styles.label}>Số điện thoại</Text>
              <TextInput
                style={styles.input}
                placeholder="+84 123 456 789"
                placeholderTextColor="#666"
                value={qrData.phone}
                onChangeText={(text) => setQrData({...qrData, phone: text})}
                keyboardType="phone-pad"
              />
            </>
          )}

          {qrType === 'wifi' && (
            <>
              <Text style={styles.label}>Tên mạng (SSID)</Text>
              <TextInput
                style={styles.input}
                placeholder="Tên WiFi"
                placeholderTextColor="#666"
                value={qrData.ssid}
                onChangeText={(text) => setQrData({...qrData, ssid: text})}
              />

              <Text style={styles.label}>Mật khẩu</Text>
              <TextInput
                style={styles.input}
                placeholder="Mật khẩu WiFi"
                placeholderTextColor="#666"
                value={qrData.password}
                onChangeText={(text) => setQrData({...qrData, password: text})}
                secureTextEntry
              />

              <Text style={styles.label}>Bảo mật</Text>
              <View style={styles.radioGroup}>
                <TouchableOpacity 
                  style={styles.radioButton}
                  onPress={() => setQrData({...qrData, encryption: 'WPA'})}
                >
                  <View style={[styles.radioCircle, qrData.encryption === 'WPA' && styles.radioCircleSelected]} />
                  <Text style={styles.radioText}>WPA/WPA2</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.radioButton}
                  onPress={() => setQrData({...qrData, encryption: 'WEP'})}
                >
                  <View style={[styles.radioCircle, qrData.encryption === 'WEP' && styles.radioCircleSelected]} />
                  <Text style={styles.radioText}>WEP</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.radioButton}
                  onPress={() => setQrData({...qrData, encryption: 'nopass'})}
                >
                  <View style={[styles.radioCircle, qrData.encryption === 'nopass' && styles.radioCircleSelected]} />
                  <Text style={styles.radioText}>Không mật khẩu</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.switchContainer}>
                <Text style={styles.switchLabel}>Mạng ẩn</Text>
                <Switch
                  value={qrData.hidden}
                  onValueChange={(value) => setQrData({...qrData, hidden: value})}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={qrData.hidden ? '#f5dd4b' : '#f4f3f4'}
                />
              </View>
            </>
          )}
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generateQR}>
          <Text style={styles.generateButtonText}>Tạo mã QR</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(23, 23, 23, 1)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    padding: 8,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  typeSelector: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  typeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#444',
  },
  typeButtonActive: {
    backgroundColor: 'rgba(183, 77, 77, 1)',
    borderColor: 'rgba(183, 77, 77, 1)',
  },
  typeButtonText: {
    color: '#999',
    fontSize: 14,
  },
  typeButtonTextActive: {
    color: 'white',
    fontWeight: '500',
  },
  form: {
    marginBottom: 24,
  },
  label: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(40, 40, 40, 1)',
    color: 'white',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#444',
    marginBottom: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  radioGroup: {
    gap: 12,
    marginBottom: 16,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#666',
  },
  radioCircleSelected: {
    borderColor: 'rgba(183, 77, 77, 1)',
    backgroundColor: 'rgba(183, 77, 77, 1)',
  },
  radioText: {
    color: 'white',
    fontSize: 14,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  switchLabel: {
    color: 'white',
    fontSize: 14,
  },
  generateButton: {
    backgroundColor: 'rgba(183, 77, 77, 1)',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  generateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default GenQRForm;