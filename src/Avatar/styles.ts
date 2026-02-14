import { StyleSheet } from 'react-native';
import { typography } from '../theme';
import { AVATAR_COLORS } from './constants';

export const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  container: {
    position: 'relative',
  },
  content: {
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: AVATAR_COLORS.border,
    backgroundColor: AVATAR_COLORS.background,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  initials: {
    fontWeight: typography.fontWeight.semibold,
    color: AVATAR_COLORS.text,
  },
  editBadge: {
    position: 'absolute',
    zIndex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AVATAR_COLORS.editBadgeBackground,
    borderColor: AVATAR_COLORS.border,
  },
  shape: {
    position: 'absolute',
    zIndex: 0,
    resizeMode: 'contain',
  },
  nameText: {
    marginTop: 12,
    fontWeight: typography.fontWeight.bold,
    color: AVATAR_COLORS.text,
    textAlign: 'center',
  },
  emailText: {
    marginTop: 4,
    color: '#8E8E93',
    textAlign: 'center',
  },
});
