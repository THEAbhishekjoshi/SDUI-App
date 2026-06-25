import { SDUIResponse } from '../types/sdui.types';
import homepageData from '../mock/homepage_payload.json';

export const fetchHomepageLayout = (): Promise<SDUIResponse> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(homepageData as SDUIResponse)
        }, 800)
    })
}