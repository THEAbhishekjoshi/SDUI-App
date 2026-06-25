import { Action } from '../types/sdui.types';
import { useCartStore } from '../store/useCartStore';
import { Alert } from 'react-native';


export const handleAction = (action: Action) => {
    const { type, payload } = action;

    switch (type) {
        case 'ADD_TO_CART':
            if (payload.id) {
                useCartStore.getState().addToCart(payload.id);
                console.log(`[Dispatcher] Added to cart: ${payload.id}`);
            }
            break;

        case 'REMOVE_FROM_CART':
            if (payload.id) {
                useCartStore.getState().removeFromCart(payload.id);
                console.log(`[Dispatcher] Removed from cart: ${payload.id}`);
            }
            break;

        case 'DEEP_LINK':
            if (payload.url) {
                Alert.alert('Navigation Triggered', `Redirecting to: ${payload.url}`);
                console.log(`[Dispatcher] Deep link executed: ${payload.url}`);
            }
            break;

        case 'APPLY_MYSTERY_GIFT_COUPON':
            if (payload.couponCode) {
                Alert.alert('Coupon Applied!', `You unlocked the offer: ${payload.couponCode}`);
                console.log(`[Dispatcher] Coupon applied: ${payload.couponCode}`);
            }
            break;

        default:
            console.warn(`[Dispatcher] Unknown action type: ${type}`);
    }
}