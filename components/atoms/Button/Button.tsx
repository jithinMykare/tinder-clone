import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconSize?: number;
  iconColor?: string;
  size?: 'small' | 'medium' | 'large';
}

export default function Button({
  icon,
  iconSize = 32,
  iconColor = '#FF6B6B',
  size = 'medium',
  style,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, styles[size], style]}
      activeOpacity={0.7}
      {...props}
    >
      <Ionicons name={icon} size={iconSize} color={iconColor} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  small: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  medium: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  large: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
});
