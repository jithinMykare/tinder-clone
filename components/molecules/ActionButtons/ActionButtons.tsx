import Button from '@/components/atoms/Button';
import { StyleSheet, View } from 'react-native';

interface ActionButtonsProps {
  onRefresh: () => void;
  onNope: () => void;
  onLike: () => void;
  disabled?: boolean;
}

export default function ActionButtons({
  onRefresh,
  onNope,
  onLike,
  disabled = false,
}: ActionButtonsProps) {
  return (
    <View style={styles.container}>
      <Button
        icon="refresh"
        iconColor="#888686ff"
        size="large"
        onPress={onRefresh}
        disabled={disabled}
        style={disabled && styles.buttonDisabled}
      />
      <Button
        icon="close"
        iconColor="#FF6B6B"
        size="large"
        onPress={onNope}
        disabled={disabled}
        style={disabled && styles.buttonDisabled}
      />
      <Button
        icon="heart"
        iconColor="#4CAF50"
        size="large"
        onPress={onLike}
        disabled={disabled}
        style={disabled && styles.buttonDisabled}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
    gap: 20,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
