import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { useColorScheme } from '../../components/useColorScheme';
import Colors from '../../constants/Colors';
import { AuthService } from '../../services/authService';

export default function RegisterChooserScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!identifier.trim() || !password) {
      Alert.alert('Thông báo', 'Vui lòng nhập email/số điện thoại và mật khẩu');
      return;
    }
    setLoading(true);
    try {
      const { user } = await AuthService.register({ identifier: identifier.trim(), password, name: name.trim() || undefined });
      Alert.alert('Thành công', 'Tạo tài khoản thành công, hãy đăng nhập.');
      router.replace('/(auth)/login');
    } catch (e) {
      Alert.alert('Đăng ký thất bại', 'Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 24, justifyContent: 'center', gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700', textAlign: 'center', marginBottom: 8 }}>Đăng ký</Text>
      <TextInput
        placeholder="Email hoặc Số điện thoại"
        autoCapitalize="none"
        value={identifier}
        onChangeText={setIdentifier}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
      />
      <TextInput
        placeholder="Mật khẩu"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
      />
      <TextInput
        placeholder="Họ tên (không bắt buộc)"
        autoCapitalize="words"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
      />
      <Pressable
        onPress={submit}
        style={({ pressed }) => ({ backgroundColor: theme.primary, paddingVertical: 14, borderRadius: 10, opacity: pressed ? 0.8 : 1 })}
        disabled={loading}
      >
        <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>{loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}</Text>
      </Pressable>
      <Pressable onPress={() => router.back()}>
        <Text style={{ color: theme.link, textAlign: 'center', marginTop: 8 }}>Quay lại</Text>
      </Pressable>
    </View>
  );
}


