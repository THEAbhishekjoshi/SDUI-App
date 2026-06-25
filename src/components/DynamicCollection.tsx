import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { ProductItem } from '../types/sdui.types';
import { ProductCard } from './ProductCard';

interface DynamicCollectionProps {
    title: string;
    items: ProductItem[];
}

export const DynamicCollection = React.memo(({ title, items }: DynamicCollectionProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <View style={styles.listContainer}>
                <FlashList
                    data={items}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <ProductCard item={item} />}
                />
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        marginVertical: 12,
        paddingLeft: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333333',
    },
    listContainer: {
        minHeight: 240,
    },
});