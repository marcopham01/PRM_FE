import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useColorScheme } from '../../components/useColorScheme';
import Colors from '../../constants/Colors';

// Mock data sản phẩm
const mockProducts = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    price: 29990000,
    image: 'https://via.placeholder.com/200x200/007AFF/FFFFFF?text=iPhone',
    category: 'Điện thoại',
  },
  {
    id: '2',
    name: 'MacBook Air M2',
    price: 25990000,
    image: 'https://via.placeholder.com/200x200/34C759/FFFFFF?text=MacBook',
    category: 'Laptop',
  },
  {
    id: '3',
    name: 'AirPods Pro',
    price: 5990000,
    image: 'https://via.placeholder.com/200x200/FF9500/FFFFFF?text=AirPods',
    category: 'Phụ kiện',
  },
  {
    id: '4',
    name: 'iPad Pro',
    price: 19990000,
    image: 'https://via.placeholder.com/200x200/FF2D92/FFFFFF?text=iPad',
    category: 'Máy tính bảng',
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const renderProduct = ({ item }) => (
    <Pressable
      style={({ pressed }) => [
        styles.productCard,
        { backgroundColor: theme.background, borderColor: theme.muted },
        pressed && { opacity: 0.8 }
      ]}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={[styles.productName, { color: theme.text }]}>{item.name}</Text>
        <Text style={[styles.productCategory, { color: theme.tabIconDefault }]}>{item.category}</Text>
        <Text style={[styles.productPrice, { color: theme.primary }]}>
          {item.price.toLocaleString('vi-VN')} ₫
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>ElectroStore</Text>
      </View>
      
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Sản phẩm nổi bật</Text>
      
      <FlatList
        data={mockProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  productList: {
    paddingBottom: 20,
  },
  productCard: {
    flex: 1,
    margin: 8,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 12,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});


