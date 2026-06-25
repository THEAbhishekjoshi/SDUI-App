import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProductItem } from '../types/sdui.types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
    title: string;
    items: ProductItem[];
}

export const ProductGrid2x2 = React.memo(({ title, items }: ProductGridProps) => {
    // Grab only the first 4 elements to preserve grid boundaries
    const gridItems = items.slice(0, 4);

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <View style={styles.grid}>
                {gridItems.map((item) => (
                    <View key={item.id} style={styles.gridCell}>
                        <ProductCard item={item} />
                    </View>
                ))}
            </View>
        </View>
    );
})

const styles = StyleSheet.create({
    container: {
        margin: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333333',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    gridCell: {
        width: '48%',
        alignItems: 'center',
        marginBottom: 10,
    },
})