import {
  AVATAR_COLORS,
  DEFAULT_AVATAR_SIZE,

  AvatarContent,
  AvatarEmail,
  AvatarImage,
  AvatarInitials,
  AvatarName,
  BottomLeftShape,
  Container,
  EditBadge,
  TopRightShape,
  Wrapper,
} from './styles';
import { AvatarProps, AvatarShape } from './types';
import { getAvatarInitials, EditPhotoIcon } from './utilities';
import rombShape from './Shapes/romb.png';

export function Avatar({
  imageSource,
  name,
  email,
  size = DEFAULT_AVATAR_SIZE,
  style,
  backgroundColor = AVATAR_COLORS.background,
  textColor = AVATAR_COLORS.text,
  shapes,
  canEdit = false,
  testID,
  accessibilityLabel,
}: AvatarProps) {
  const initials = getAvatarInitials(name);
  const label = accessibilityLabel ?? (name ? `${name} avatar` : 'User avatar');
  const editIconSize = 20;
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
          {initials}
        </AvatarInitials>
      )}
      {canEdit && (
        <EditBadge
          size={editIconSize}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          <EditPhotoIcon size={editIconSize} color={AVATAR_COLORS.editBadgeIcon} />
        </EditBadge>
      )}
    </AvatarContent>
  );

  const avatarNode = (
    <Container
      testID={testID}
      accessibilityRole="image"
      accessibilityLabel={label}
      size={size}
    >
      {shapesNode}
      {avatarContentNode}
    </Container>
  );

  const nameNode = name && email && (
    <>
      <AvatarName
        textColor={textColor}
        numberOfLines={1}
      >
        {name}
      </AvatarName>
      <AvatarEmail
        textColor={textColor}
        numberOfLines={1}
      >
        {email}
      </AvatarEmail>
    </>
  );

  return (
    <Wrapper style={style}>
      {avatarNode}
      {nameNode}
    </Wrapper>
  );
}
