import Svg, { Path } from "react-native-svg";
import { AVATAR_COLORS, DEFAULT_EDIT_PHOTO_COPY, FALLBACK_INITIALS } from "./consts";
import { Alert } from "react-native";
import * as ImagePicker from 'expo-image-picker';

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
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
                d="M6 3.5V7M4.25 5.25H7.75"
                stroke={color}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M4.25 9.5C4.25 8.95 4.7 8.5 5.25 8.5H8L9.2 6.75H14.8L16 8.5H18.75C19.3 8.5 19.75 8.95 19.75 9.5V17.25C19.75 17.8 19.3 18.25 18.75 18.25H5.25C4.7 18.25 4.25 17.8 4.25 17.25V9.5Z"
                stroke={color}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M12 15.25C13.38 15.25 14.5 14.13 14.5 12.75C14.5 11.37 13.38 10.25 12 10.25C10.62 10.25 9.5 11.37 9.5 12.75C9.5 14.13 10.62 15.25 12 15.25Z"
                stroke={color}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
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
