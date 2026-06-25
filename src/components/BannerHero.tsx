import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Action } from '../types/sdui.types';
import { handleAction } from '../utils/ActionDispatcher';

interface BannerHeroProps {
    imageUrl: string;
    title: string;
    action?: Action;
}

export const BannerHero = React.memo(({ imageUrl, title, action }: BannerHeroProps) => {
    const handlePress = () => {
        if (action) {
            handleAction(action);
        }
    };

    return (
        <TouchableOpacity activeOpacity={action ? 0.9 : 1} onPress={handlePress} style={styles.container}>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <View style={styles.overlay}>
                <Text style={styles.title}>{title}</Text>
            </View>
        </TouchableOpacity>
    );
});

const styles = StyleSheet.create({
    container: {
        margin: 12,
        borderRadius: 12,
        overflow: 'hidden',
        height: 180,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'flex-end',
        padding: 16,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
});