export interface Action {
    type: 'ADD_TO_CART' | 'REMOVE_FROM_CART' | 'DEEP_LINK' | 'APPLY_MYSTERY_GIFT_COUPON';
    payload: {
        id?: string;
        url?: string;
        couponCode?: string;
    };
}

export interface UITheme {
    primary: string;
    background: string;
    text: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    action?: Action;
}

export interface BaseComponentProps {
    id: string;
    type: string;
}

export interface BannerHeroProps extends BaseComponentProps {
    type: 'BANNER_HERO';
    props: {
        imageUrl: string;
        title: string;
        action?: Action;
    };
}

export interface DynamicCollectionProps extends BaseComponentProps {
    type: 'DYNAMIC_COLLECTION';
    props: {
        title: string;
        items: ProductItem[];
    };
}

export interface ProductGridProps extends BaseComponentProps {
    type: 'PRODUCT_GRID_2X2';
    props: {
        title: string;
        items: ProductItem[]; // Should ideally handle exactly 4 elements
    };
}

// Union representation of all valid schema blocks
export type SDUIComponent = BannerHeroProps | DynamicCollectionProps | ProductGridProps | { id: string; type: string; props: any };

export interface LiveCampaign {
    id: 'BACK_TO_SCHOOL' | 'SUMMER_PLAYHOUSE' | 'MYSTERY_GIFT_CARNIVAL';
    overlayType: 'FULL_SCREEN_OVERLAY';
    animationUrl: string;
}

export interface SDUIResponse {
    theme: UITheme;
    campaign?: LiveCampaign;
    components: SDUIComponent[];
}