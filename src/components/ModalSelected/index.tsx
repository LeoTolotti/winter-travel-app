import StarRating from '@/components/StarRating';
import { Ionicons } from '@expo/vector-icons';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import CounterButton from '@/components/CounterButton';
import { useState } from 'react';
import CachedImage from '@/components/CachedImage';
import { texts } from '@/database/texts';
import type { Destination } from '@/types/destination';
import { formatPrice, splitName } from '@/utils/destination';
import { colors, fontSizes } from '@/theme';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const borderRadiusTop = Math.min(screenWidth, screenHeight) * 0.15;

interface Props {
  /** The modal is open while a destination is selected */
  selectedDestination: Destination | null;
  onClose: () => void;
}

export default function ModalSelected({ selectedDestination, onClose }: Props) {
  const [travelers, setTravelers] = useState(1);

  const close = () => {
    setTravelers(1);
    onClose();
  };

  return (
    <Modal
      visible={selectedDestination !== null}
      animationType="slide"
      transparent={false}
      onRequestClose={close}
    >
      <View style={styles.modalContainer}>
        <TouchableOpacity
          onPress={close}
          style={styles.closeButton}
          accessibilityRole="button"
          accessibilityLabel="Close"
        >
          <Ionicons name="close" size={32} color={colors.textStrong} />
        </TouchableOpacity>
        {selectedDestination && (
          <>
            <CachedImage
              uri={selectedDestination.image}
              style={styles.modalImage}
            />

            <View style={styles.container}>
              <View style={styles.boxDescription}>
                <View>
                  <Text style={styles.modalTitle}>
                    {splitName(selectedDestination.name).place}
                  </Text>
                  <Text style={styles.modalText}>
                    <Ionicons name="location-outline" />{' '}
                    {splitName(selectedDestination.name).country}
                  </Text>
                  <StarRating rating={selectedDestination.rating} />
                </View>

                <View style={styles.boxCount}>
                  <CounterButton
                    count={travelers}
                    setCount={setTravelers}
                    min={1}
                    label={texts.en.travelers}
                  />

                  <Text style={styles.modalText}>
                    <Ionicons name="time-outline" /> {selectedDestination.days}{' '}
                    {texts.en.days}
                  </Text>
                </View>

                <View>
                  <Text style={styles.modalTitle}>{texts.en.description}</Text>
                  <Text style={styles.modalText}>
                    {selectedDestination.description}
                  </Text>
                </View>
              </View>

              <View style={styles.boxBuy}>
                <Text
                  style={styles.modalTitle}
                  accessibilityLabel="Total price"
                >
                  {formatPrice(selectedDestination.price * travelers)}
                </Text>
                <TouchableOpacity
                  onPress={close}
                  style={styles.buyButton}
                  accessibilityRole="button"
                >
                  <Text style={styles.textButton}>{texts.en.buyNow}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    position: 'relative',
  },
  container: {
    height: screenHeight * 0.6,
    position: 'absolute',
    bottom: 0,
    zIndex: 2,
    backgroundColor: colors.surface,
    borderRadius: borderRadiusTop,
    padding: 30,
  },
  modalImage: {
    width: '100%',
    height: screenHeight * 0.5,
    zIndex: 1,
  },
  boxCount: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 20,
  },
  boxBuy: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
    paddingBottom: 20,
  },
  boxDescription: {
    flex: 1,
    gap: 20,
  },
  modalTitle: {
    fontSize: fontSizes.xxl,
    fontWeight: '700',
  },
  textButton: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: colors.surface,
  },
  modalText: {
    fontSize: fontSizes.md,
    fontWeight: '500',
  },
  buyButton: {
    backgroundColor: colors.primary,
    padding: 20,
    borderRadius: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
    borderRadius: 999,
    backgroundColor: colors.surface,
  },
});
