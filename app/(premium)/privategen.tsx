import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';
import { MaterialIcons, Feather } from '@expo/vector-icons';

const PrivateQRForm = ({ onGenerateQR, onClose }) => {
  const [formData, setFormData] = useState({
    message: '',
    password: '',
    confirmPassword: '',
    expiration: '24h'
  });

  const generatePrivateQR = () => {
    if (!formData.message.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập thông điệp');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu không khớp');
      return;
    }

    if (formData.password.length < 4) {
      Alert.alert('Lỗi', 'Mật khẩu phải có ít nhất 4 ký tự');
      return;
    }

    const qrData = JSON.stringify({
      type: 'private',
      message: formData.message,
      password: formData.password,
      expiration: formData.expiration,
      timestamp: new Date().toISOString()
    });

    onGenerateQR(qrData, 'private');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Private QR</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.featureBadge}>
          <Feather name="crown" size={16} color="yellow" />
          <Text style={styles.featureText}>Tính năng cao cấp</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Thông điệp bí mật</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Nhập thông điệp bí mật của bạn..."
            placeholderTextColor="#666"
            value={formData.message}
            onChangeText={(text) => setFormData({...formData, message: text})}
            multiline
            numberOfLines={4}
          />

          <Text style={styles.label}>Mật khẩu bảo vệ</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập mật khẩu"
            placeholderTextColor="#666"
            value={formData.password}
            onChangeText={(text) => setFormData({...formData, password: text})}
            secureTextEntry
          />

          <TextInput
            style={styles.input}
            placeholder="Xác nhận mật khẩu"
            placeholderTextColor="#666"
            value={formData.confirmPassword}
            onChangeText={(text) => setFormData({...formData, confirmPassword: text})}
            secureTextEntry
          />

          <Text style={styles.label}>Thời gian hết hạn</Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity 
              style={styles.radioButton}
              onPress={() => setFormData({...formData, expiration: '1h'})}
            >
              <View style={[styles.radioCircle, formData.expiration === '1h' && styles.radioCircleSelected]} />
              <Text style={styles.radioText}>1 giờ</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.radioButton}
              onPress={() => setFormData({...formData, expiration: '24h'})}
            >
              <View style={[styles.radioCircle, formData.expiration === '24h' && styles.radioCircleSelected]} />
              <Text style={styles.radioText}>24 giờ</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.radioButton}
              onPress={() => setFormData({...formData, expiration: '7d'})}
            >
              <View style={[styles.radioCircle, formData.expiration === '7d' && styles.radioCircleSelected]} />
              <Text style={styles.radioText}>7 ngày</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.radioButton}
              onPress={() => setFormData({...formData, expiration: '30d'})}
            >
              <View style={[styles.radioCircle, formData.expiration === '30d' && styles.radioCircleSelected]} />
              <Text style={styles.radioText}>30 ngày</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.securityInfo}>
          <Feather name="shield" size={20} color="#4CAF50" />
          <Text style={styles.securityText}>
            Thông điệp của bạn sẽ được mã hóa và chỉ có thể xem được bằng mật khẩu
          </Text>
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={generatePrivateQR}>
          <Feather name="lock" size={20} color="white" />
          <Text style={styles.generateButtonText}>Tạo QR bảo mật</Text>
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
  featureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 0, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  featureText: {
    color: 'yellow',
    fontSize: 14,
    fontWeight: '600',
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
  securityInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  securityText: {
    color: '#4CAF50',
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  generateButton: {
    backgroundColor: 'rgba(183, 77, 77, 1)',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PrivateQRForm;