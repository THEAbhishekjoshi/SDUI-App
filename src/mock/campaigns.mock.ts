import { SDUIResponse } from '../types/sdui.types';

export const CAMPAIGNS: Record<string, SDUIResponse> = {
    DEFAULT: {
        theme: { primary: '#FF9933', background: '#FFF5E6', text: '#333333' },
        components: [
            {
                id: 'banner_default',
                type: 'BANNER_HERO',
                props: {
                    imageUrl: 'https://picsum.photos/800/400?random=10',
                    title: 'All Essentials Delivered In Minutes',
                }
            }
        ]
    },
    BACK_TO_SCHOOL: {
        theme: { primary: '#0052CC', background: '#FFEB00', text: '#0052CC' },
        campaign: {
            id: 'BACK_TO_SCHOOL',
            overlayType: 'FULL_SCREEN_OVERLAY',
            animationUrl: 'https://assets5.lottiefiles.com/packages/lf20_9aa9v9ky.json'
        },
        components: [
            {
                id: 'banner_school',
                type: 'BANNER_HERO',
                props: {
                    imageUrl: 'https://picsum.photos/800/400?random=20',
                    title: 'Back To School Mega-Sale!',
                }
            },
            {
                id: 'collection_school',
                type: 'DYNAMIC_COLLECTION',
                props: {
                    title: 'Lunchboxes & Bags 🎒',
                    items: [
                        { id: 'sc_1', name: 'Insulated School Lunchbox', price: 299, imageUrl: 'https://picsum.photos/200/200?random=21', action: { type: 'ADD_TO_CART', payload: { id: 'sc_1' } } },
                        { id: 'sc_2', name: 'Waterproof Ergonomic Bag', price: 599, imageUrl: 'https://picsum.photos/200/200?random=22', action: { type: 'ADD_TO_CART', payload: { id: 'sc_2' } } },
                        { id: 'sc_3', name: 'Sipper Bottle Set', price: 199, imageUrl: 'https://picsum.photos/200/200?random=23', action: { type: 'ADD_TO_CART', payload: { id: 'sc_3' } } }
                    ]
                }
            }
        ]
    },
    SUMMER_PLAYHOUSE: {
        theme: { primary: '#008080', background: '#E0F7FA', text: '#004D40' },
        campaign: {
            id: 'SUMMER_PLAYHOUSE',
            overlayType: 'FULL_SCREEN_OVERLAY',
            animationUrl: 'https://assets10.lottiefiles.com/packages/lf20_0yfs9t1g.json'
        },
        components: [
            {
                id: 'banner_summer',
                type: 'BANNER_HERO',
                props: {
                    imageUrl: 'https://picsum.photos/800/400?random=30',
                    title: 'Summer Playhouse Festival ☀️',
                }
            },
            {
                id: 'collection_summer',
                type: 'DYNAMIC_COLLECTION',
                props: {
                    title: 'Petting Zoo & Pool Toys 🏖️',
                    items: [
                        { id: 'sum_1', name: 'Petting Zoo Entrance Ticket', price: 450, imageUrl: 'https://picsum.photos/200/200?random=31', action: { type: 'ADD_TO_CART', payload: { id: 'sum_1' } } },
                        { id: 'sum_2', name: 'Inflatable Beach Ball', price: 99, imageUrl: 'https://picsum.photos/200/200?random=32', action: { type: 'ADD_TO_CART', payload: { id: 'sum_2' } } },
                        { id: 'sum_3', name: 'Kids Inflatable Pool', price: 899, imageUrl: 'https://picsum.photos/200/200?random=33', action: { type: 'ADD_TO_CART', payload: { id: 'sum_3' } } }
                    ]
                }
            }
        ]
    },
    MYSTERY_GIFT_CARNIVAL: {
        theme: { primary: '#D32F2F', background: '#FFEBEE', text: '#B71C1C' },
        campaign: {
            id: 'MYSTERY_GIFT_CARNIVAL',
            overlayType: 'FULL_SCREEN_OVERLAY',
            animationUrl: 'https://assets4.lottiefiles.com/packages/lf20_tivunq3b.json'
        },
        components: [
            {
                id: 'banner_mystery',
                type: 'BANNER_HERO',
                props: {
                    imageUrl: 'https://picsum.photos/800/400?random=40',
                    title: 'Mystery Gift Carnival 🎁',
                    action: {
                        type: 'APPLY_MYSTERY_GIFT_COUPON',
                        payload: { couponCode: 'MYSTERY_GIFT_50' }
                    }
                }
            },
            {
                id: 'grid_mystery',
                type: 'PRODUCT_GRID_2X2',
                props: {
                    title: 'Unlock Carnival Rewards',
                    items: [
                        { id: 'myst_1', name: 'Stuffed Plush Toy Bear', price: 350, imageUrl: 'https://picsum.photos/200/200?random=41', action: { type: 'ADD_TO_CART', payload: { id: 'myst_1' } } },
                        { id: 'myst_2', name: 'Colorful Baby Rattle', price: 120, imageUrl: 'https://picsum.photos/200/200?random=42', action: { type: 'ADD_TO_CART', payload: { id: 'myst_2' } } },
                        { id: 'myst_3', name: 'Educational Toy Blocks', price: 490, imageUrl: 'https://picsum.photos/200/200?random=43', action: { type: 'ADD_TO_CART', payload: { id: 'myst_3' } } },
                        { id: 'myst_4', name: 'Musical Activity Table', price: 1250, imageUrl: 'https://picsum.photos/200/200?random=44', action: { type: 'ADD_TO_CART', payload: { id: 'myst_4' } } }
                    ]
                }
            }
        ]
    }
}