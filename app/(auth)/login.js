import { useRouter } from 'expo-router';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { useColorScheme } from '../../components/useColorScheme';
import Colors from '../../constants/Colors';
import { useLoginViewModel } from '../../viewmodels/useLoginViewModel';

export default function LoginScreen() {
  const router = useRouter();
  const { state, actions } = useLoginViewModel();
  const { email, password, loading } = state;
  const { setEmail, setPassword, submit } = actions;
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const onLogin = async () => {
    const result = await submit();
    if (result?.ok) {
      router.replace('/(tabs)');
    }
  };

  return (
    <View style={{ flex: 1, padding: 16, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', marginBottom: 16 }}>Đăng nhập</Text>
      <TextInput
        placeholder="Email hoặc Số điện thoại"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 }}
      />
      <TextInput
        placeholder="Mật khẩu"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 16 }}
      />
      <View style={{ marginTop: 8 }}>
        <Pressable
          onPress={onLogin}
          style={({ pressed }) => ({ backgroundColor: theme.primary, paddingVertical: 14, borderRadius: 10, opacity: pressed ? 0.8 : 1 })}
          disabled={loading}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>{loading ? 'Đang đăng nhập...' : 'Đăng nhập'}</Text>
        </Pressable>
      </View>
      <View style={{ marginTop: 12 }}>
        <Pressable
          onPress={() => Alert.alert('Thông báo', 'Đăng nhập Google sẽ sớm hỗ trợ.')}
          style={({ pressed }) => ({ backgroundColor: '#EA4335', paddingVertical: 14, borderRadius: 10, opacity: pressed ? 0.8 : 1 })}
          disabled={loading}
        >
          <Text style={{ color: 'white', textAlign: 'center', fontWeight: '700' }}>Đăng nhập với Google</Text>
        </Pressable>
      </View>
      <View style={{ marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Pressable onPress={() => router.push('/(auth)/forgot')}>
          <Text style={{ color: theme.link }}>Quên mật khẩu?</Text>
        </Pressable>
        <Pressable onPress={() => router.replace('/(auth)/register')}>
          <Text style={{ color: theme.link }}>Tạo tài khoản</Text>
        </Pressable>
      </View>
    </View>
  );
}


