import { Alert, Pressable } from 'react-native';
import {
  AvatarContent,
  AvatarEmail,
  AvatarImage,
  AvatarInitials,
  AvatarName,
  AvatarNameContainer,
  BottomLeftShape,
  Container,
  EditBadge,
  TopRightShape,
  Wrapper,
} from './styles';
import { AvatarProps } from './types';
import { getAvatarInitials, EditPhotoIcon, pickFromGallery, takePhoto } from './utilities';
import rombShape from './Shapes/romb.png';
import {
  AVATAR_COLORS,
  DEFAULT_AVATAR_SIZE
} from './consts';

export function Avatar({
  imageSource,
  name,
  email,
  size = DEFAULT_AVATAR_SIZE,
  style,
  backgroundColor = AVATAR_COLORS.background,
  textColor = AVATAR_COLORS.text,
  noDetails = false,
  shapes,
  onPhotoChange,
  onNamePress,
  testID,
  accessibilityLabel,
}: AvatarProps) {
  const label = accessibilityLabel ?? (name ? `${name} avatar` : 'User avatar');
  const editBadgeSize = 20;
  const shapesMap = {
    romb: rombShape,
  };

  const shapesNode = shapes && (
    <>
      <TopRightShape
        source={shapesMap[shapes]}
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      />
      <BottomLeftShape
        source={shapesMap[shapes]}
        accessible={false}
        importantForAccessibility="no-hide-descendants"
      />
    </>
  );

  const avatarContentNode = (
    <AvatarContent
      size={size}
      backgroundColor={backgroundColor}
      borderColor={AVATAR_COLORS.border}
    >
      {imageSource ? (
        <AvatarImage source={imageSource} size={size} />
      ) : (
        <AvatarInitials
          size={size}
          textColor={textColor}
        >
          {getAvatarInitials(name)}
        </AvatarInitials>
      )}
    </AvatarContent>
  );

  const handleEditPhoto = () => {
    if (!onPhotoChange) return;
    Alert.alert('Profile photo', 'Choose an option', [
      {
        text: 'Choose from gallery',
        onPress: () => pickFromGallery(onPhotoChange),
      },
      {
        text: 'Take photo',
        onPress: () => takePhoto(onPhotoChange),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const avatarNode = (
    <Container
      testID={testID}
      accessibilityRole="image"
      accessibilityLabel={label}
      size={size}
    >
      {shapesNode}
      {avatarContentNode}
      {onPhotoChange && (
        <EditBadge
          as={Pressable}
          onPress={handleEditPhoto}
          size={editBadgeSize}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Edit profile photo"
          importantForAccessibility="no-hide-descendants"
          testID="edit-avatar-button"
          backgroundColor={AVATAR_COLORS.editBadgeBackground}
          borderColor={AVATAR_COLORS.border}
        >
          <EditPhotoIcon size={editBadgeSize} color={AVATAR_COLORS.editBadgeIcon} />
        </EditBadge>
      )}
    </Container>
  );

  const nameText = name && (
    <AvatarName
      numberOfLines={1}
    >
      {name}
    </AvatarName>
  );

  const nameNode = (
    <AvatarNameContainer>
      {onNamePress ? (
        <Pressable
          onPress={onNamePress}
          accessibilityRole="button"
          accessibilityLabel={name}
          hitSlop={{ top: 8, bottom: 8, left: 16, right: 16 }}
          testID="avatar-name-button"
        >
          {nameText}
        </Pressable>
      ) : (
        nameText
      )}
      {email && (
        <AvatarEmail
          numberOfLines={1}
        >
          {email}
        </AvatarEmail>
      )}
    </AvatarNameContainer>
  );

  return (
    <Wrapper style={style}>
      {avatarNode}
      {!noDetails && nameNode}
    </Wrapper>
  );
}
