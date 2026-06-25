import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, SafeAreaView, ScrollView, Platform, StatusBar } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { ThemeProvider } from './context/ThemeContext';
import { RenderComponent } from './utils/ComponentRegistry';
import { CampaignOverlay } from './components/CampaignOverlay';
import { useCartStore } from './store/useCartStore';
import { SDUIResponse } from './types/sdui.types';
import { fetchHomepageLayout } from './services/api.service';
import { CAMPAIGNS } from './mock/campaigns.mock';

export default function SDUIApp() {
    const [loading, setLoading] = useState(true)
    const [layout, setLayout] = useState<SDUIResponse | null>(null)
    const [activeKey, setActiveKey] = useState<string>('DEFAULT')
    const totalCartItems = useCartStore((state) => state.getCartCount())

    useEffect(() => {
        setLoading(true)
        fetchHomepageLayout().then((data) => {
            setLayout(data)
            setLoading(false)
        })
    }, [])


    const switchCampaign = (key: string) => {
        setActiveKey(key)
        setLayout(CAMPAIGNS[key])
    }

    if (loading || !layout) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#FF9933" />
                <Text style={styles.loadingText}>Loading Kiddo Homepage...</Text>
            </View>
        )
    }

    return (
        <ThemeProvider theme={layout.theme}>
            <SafeAreaView style={[styles.container, { backgroundColor: layout.theme.background }]}>


                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Kiddo Express</Text>
                    <View style={[styles.cartIndicator, { backgroundColor: layout.theme.primary }]}>
                        <Text style={styles.cartText}>🛒 {totalCartItems} items</Text>
                    </View>
                </View>


                <View>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.campaignSelector}
                    >
                        {Object.keys(CAMPAIGNS).map((key) => (
                            <TouchableOpacity
                                key={key}
                                style={[
                                    styles.tab,
                                    activeKey === key && { backgroundColor: layout.theme.primary }
                                ]}
                                onPress={() => switchCampaign(key)}
                            >
                                <Text style={[styles.tabText, activeKey === key && { color: '#FFFFFF' }]}>
                                    {key.replace(/_/g, ' ')}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <View style={styles.listContainer}>
                    <FlashList
                        data={layout.components}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <RenderComponent type={item.type} props={item.props} />
                        )}
                        contentContainerStyle={styles.scrollList}
                        showsVerticalScrollIndicator={false}
                    />
                </View>


                <CampaignOverlay campaignId={layout.campaign?.id || null} />

            </SafeAreaView>
        </ThemeProvider>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
        fontWeight: '500',
        color: '#666666',
    },
    header: {
        height: 60,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
        elevation: 2,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FF9933',
    },
    cartIndicator: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    cartText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 13,
    },
    campaignSelector: {
        flexDirection: 'row',
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        gap: 8, // Adds consistent spacing between tabs
    },
    tab: {
        paddingVertical: 6,
        paddingHorizontal: 8,
        borderRadius: 6,
        backgroundColor: '#F5F5F5',
    },
    tabText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#666666',
    },
    listContainer: {
        flex: 1,
    },
    scrollList: {
        paddingBottom: 40,
    },
})