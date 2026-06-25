import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { ProductItem } from '../types/sdui.types';
import { useCartStore } from '../store/useCartStore';
import { useAppTheme } from '../context/ThemeContext';
import { handleAction } from '../utils/ActionDispatcher';

interface ProductCardProps {
    item: ProductItem;
}

export const ProductCard = React.memo(({ item }: ProductCardProps) => {
    const theme = useAppTheme();

    const quantity = useCartStore((state) => state.cart[item.id] || 0);

    const onAdd = () => {
        if (item.action) {
            handleAction(item.action);
        } else {
            handleAction({ type: 'ADD_TO_CART', payload: { id: item.id } });
        }
    };

    const onRemove = () => {
        handleAction({ type: 'REMOVE_FROM_CART', payload: { id: item.id } });
    };

    return (
        <View style={[styles.card, { backgroundColor: '#FFFFFF' }]}>
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
            <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
            <Text style={[styles.price, { color: theme.text }]}>₹{item.price}</Text>

            {quantity === 0 ? (
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.primary }]}
                    onPress={onAdd}
                >
                    <Text style={styles.buttonText}>ADD</Text>
                </TouchableOpacity>
            ) : (
                <View style={styles.counterContainer}>
                    <TouchableOpacity
                        style={[styles.counterButton, { borderColor: theme.primary }]}
                        onPress={onRemove}
                    >
                        <Text style={[styles.counterText, { color: theme.primary }]}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{quantity}</Text>
                    <TouchableOpacity
                        style={[styles.counterButton, { borderColor: theme.primary, backgroundColor: theme.primary }]}
                        onPress={onAdd}
                    >
                        <Text style={[styles.counterText, { color: '#FFFFFF' }]}>+</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    )
})

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        padding: 10,
        margin: 6,
        width: 140,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        alignItems: 'center',
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 8,
        resizeMode: 'contain',
    },
    name: {
        fontSize: 13,
        fontWeight: '600',
        marginTop: 8,
        textAlign: 'center',
        height: 36,
    },
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        marginVertical: 4,
    },
    button: {
        width: '100%',
        paddingVertical: 6,
        borderRadius: 6,
        alignItems: 'center',
        marginTop: 6,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 12,
    },
    counterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 6,
    },
    counterButton: {
        borderWidth: 1,
        borderRadius: 6,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    counterText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    quantityText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
})