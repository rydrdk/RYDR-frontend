import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Moto = {
  id: string;
  name: string;
  meta?: string;
  image?: any;
  photos?: string[];
};

type Props = {
  bike: Moto;
  onEdit?: (bike: Moto) => void;
  onDelete?: (id: string) => void;
};

export default function MotorcycleCard({ bike, onEdit, onDelete }: Props) {
  const [showGallery, setShowGallery] = useState(false);
  const photos = bike.photos || [];

  return (
    <>
      <View style={styles.card}>
        <TouchableOpacity onPress={() => photos.length > 0 && setShowGallery(true)} activeOpacity={0.8}>
          {bike.image ? (
            <Image source={bike.image} style={styles.image} />
          ) : photos.length > 0 ? (
            <Image source={{ uri: photos[0] }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <MaterialCommunityIcons name="camera-plus" size={24} color="#fff" />
            </View>
          )}
          {photos.length > 1 && (
            <View style={styles.photoBadge}>
              <MaterialCommunityIcons name="image-multiple" size={14} color="#fff" />
              <Text style={styles.photoBadgeText}>{photos.length}</Text>
            </View>
          )}
        </TouchableOpacity>

        <View style={styles.info}>
          <Text style={styles.name}>{bike.name}</Text>
          <Text style={styles.meta}>{bike.meta}</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit?.(bike)} style={styles.actionBtn}>
            <Text style={styles.actionText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal visible={showGallery} animationType="fade" transparent onRequestClose={() => setShowGallery(false)}>
        <View style={styles.galleryOverlay}>
          <TouchableOpacity style={styles.closeButton} onPress={() => setShowGallery(false)}>
            <MaterialCommunityIcons name="close" size={32} color="#fff" />
          </TouchableOpacity>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.galleryScroll}
          >
            {photos.map((uri, i) => (
              <View key={i} style={styles.gallerySlide}>
                <Image source={{ uri }} style={styles.galleryImage} contentFit="contain" />
              </View>
            ))}
          </ScrollView>
          <View style={styles.galleryFooter}>
            <Text style={styles.galleryTitle}>{bike.name}</Text>
            <Text style={styles.galleryMeta}>{bike.meta}</Text>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#eee', backgroundColor: '#fff', marginBottom: 10 },
  image: { width: 88, height: 60, borderRadius: 8, marginRight: 12 },
  imagePlaceholder: {
    width: 88,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#ff914d',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoBadge: {
    position: 'absolute',
    bottom: 4,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  photoBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  info: { flex: 1 },
  name: { fontWeight: '700', color: '#000', fontSize: 15 },
  meta: { color: '#666', marginTop: 4, fontSize: 13 },
  actions: { marginLeft: 8, alignItems: 'flex-end' },
  actionBtn: { paddingHorizontal: 8, paddingVertical: 6 },
  actionText: { color: '#ff914d', fontWeight: '600' },
  galleryOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  galleryScroll: {
    flexGrow: 1,
  },
  gallerySlide: {
    width: require('react-native').Dimensions.get('window').width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  galleryImage: {
    width: '100%',
    height: '80%',
  },
  galleryFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  galleryTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  galleryMeta: {
    color: '#ccc',
    fontSize: 14,
  },
});
