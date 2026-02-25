import { AVATAR_COLORS, DEFAULT_EDIT_PHOTO_COPY, FALLBACK_INITIALS } from "./consts";
import { Alert } from "react-native";
import * as ImagePicker from 'expo-image-picker';
import { Icon } from '../Icon';

export function getAvatarInitials(name?: string | null): string {
    if (name == null || name.trim().length === 0) {
        return FALLBACK_INITIALS;
    }

    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) {
        return parts[0].charAt(0).toUpperCase();
    }

    return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
    }

export function EditPhotoIcon({ size = 20, color = AVATAR_COLORS.editBadgeIcon }: { size?: number; color?: string }) {
    return <Icon name="edit-photo" size={size} color={color} />;
}

export const pickFromGallery = async (onPhotoSelected: (imageUri: string) => void) => {
    if (!onPhotoSelected) return;
    try {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
        Alert.alert(
            'Permission required',
            DEFAULT_EDIT_PHOTO_COPY.permissionLibrary,
            [{ text: 'OK' }]
        );
        return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
        });
        if (!result.canceled && result.assets?.[0]?.uri) {
        onPhotoSelected(result.assets[0].uri);
        }
    } catch (err) {
        console.error('[Avatar] Failed to pick image:', err);
        Alert.alert(DEFAULT_EDIT_PHOTO_COPY.alertTitle, DEFAULT_EDIT_PHOTO_COPY.errorSelect);
    }
};

export const takePhoto = async (onPhotoSelected: (imageUri: string) => void) => {
    if (!onPhotoSelected) return;
    try {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert(
                'Permission required',
                DEFAULT_EDIT_PHOTO_COPY.permissionCamera,
                [{ text: 'OK' }]
            );
            return;
        }
        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });
        if (!result.canceled && result.assets?.[0]?.uri) {
            onPhotoSelected?.(result.assets[0].uri);
        }
    } catch (err) {
        console.error('[Avatar] Failed to take photo:', err);
        Alert.alert(DEFAULT_EDIT_PHOTO_COPY.alertTitle, DEFAULT_EDIT_PHOTO_COPY.errorCapture);
    }
};
