import React from 'react';
import { BannerHero } from '../components/BannerHero';
import { DynamicCollection } from '../components/DynamicCollection';
import { ProductGrid2x2 } from '../components/ProductGrid2x2';

// 1. Declare dynamic layout mapping definition
const REGISTRY: Record<string, React.ComponentType<any>> = {
    BANNER_HERO: BannerHero,
    DYNAMIC_COLLECTION: DynamicCollection,
    PRODUCT_GRID_2X2: ProductGrid2x2,
};

interface RenderComponentProps {
    type: string;
    props: any;
}

/**
 * Registry Factory Core Engine.
 * Defensive Resilience Rule: Drops unrecognized node components quietly instead of crashing.
 */
export const RenderComponent = React.memo(({ type, props }: RenderComponentProps) => {
    const VisualComponent = REGISTRY[type];

    if (!VisualComponent) {
        // Graceful drop matching the structural resilience rules
        console.warn(`[SDUI Registry] Unrecognized layout signature ignored: ${type}`);
        return null;
    }

    return <VisualComponent {...props} />;
});