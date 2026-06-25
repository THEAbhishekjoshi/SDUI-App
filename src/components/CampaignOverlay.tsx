import React from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';

interface CampaignOverlayProps {
    campaignId: 'BACK_TO_SCHOOL' | 'SUMMER_PLAYHOUSE' | 'MYSTERY_GIFT_CARNIVAL' | null;
}

export const CampaignOverlay = ({ campaignId }: CampaignOverlayProps) => {
    if (!campaignId) return null;


    let sourceUrl = '';
    if (campaignId === 'BACK_TO_SCHOOL') {
        sourceUrl = 'https://assets5.lottiefiles.com/packages/lf20_9aa9v9ky.json';
    } else if (campaignId === 'SUMMER_PLAYHOUSE') {

        sourceUrl = 'https://assets10.lottiefiles.com/packages/lf20_0yfs9t1g.json';
    } else if (campaignId === 'MYSTERY_GIFT_CARNIVAL') {
        sourceUrl = 'https://assets4.lottiefiles.com/packages/lf20_tivunq3b.json';
    }

    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
            <LottieView
                source={{ uri: sourceUrl }}
                autoPlay
                loop
                style={styles.animation}
                resizeMode="cover"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    animation: {
        width: '100%',
        height: '100%',
    },
});