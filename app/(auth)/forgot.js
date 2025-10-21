import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { useColorScheme } from '../../components/useColorScheme';
import Colors from '../../constants/Colors';

export default function ForgotScreen() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1); // 1: nhập email/điện thoại, 2: nhập OTP + mật khẩu mới
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const requestOtp = async () => {
    if (!identifier.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập email hoặc số điện thoại.');
      return;
    }
    setLoading(true);
    try {
      // TODO: Gọi API gửi OTP bằng email/điện thoại
      await new Promise((r) => setTimeout(r, 600));
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (!otp.trim() || !newPassword) {
      Alert.alert('Lỗi', 'Vui lòng nhập mã OTP và mật khẩu mới.');
      return;
    }
    setLoading(true);
    try {
      // TODO: Gọi API xác thực OTP và đặt lại mật khẩu
      await new Promise((r) => setTimeout(r, 600));
      Alert.alert('Thành công', 'Mật khẩu đã được đặt lại. Hãy đăng nhập.');
      router.replace('/(auth)/login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      {step === 1 ? (
        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 8 }}>Quên mật khẩu</Text>
          <TextInput
            placeholder="Email hoặc Số điện thoại"
            autoCapitalize="none"
            value={identifier}
            onChangeText={setIdentifier}
            style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
          />
          <Pressable
            onPress={requestOtp}
            style={({ pressed }) => ({ backgroundColor: theme.primary, paddingVertical: 14, borderRadius: 10, opacity: pressed ? 0.8 : 1 })}
            disabled={loading}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>{loading ? 'Đang gửi OTP...' : 'Gửi OTP'}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 8 }}>Nhập OTP và mật khẩu mới</Text>
          <TextInput
            placeholder="Mã OTP"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
          />
          <TextInput
            placeholder="Mật khẩu mới"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
            style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
          />
          <Pressable
            onPress={resetPassword}
            style={({ pressed }) => ({ backgroundColor: theme.primary, paddingVertical: 14, borderRadius: 10, opacity: pressed ? 0.8 : 1 })}
            disabled={loading}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>{loading ? 'Đang đặt lại...' : 'Đặt lại mật khẩu'}</Text>
          </Pressable>
        </View>
      )}

      <View style={{ marginTop: 16 }}>
        <Pressable onPress={() => router.replace('/(auth)/login')}>
          <Text style={{ color: theme.link, textAlign: 'center' }}>Quay lại đăng nhập</Text>
        </Pressable>
      </View>
    </View>
  );
}


