import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { type Product } from './FeaturedProductStore';

export const useCartAndFavoriteStore = defineStore('cartAndFavorite', () => {
    // Initialize cartItems and favoriteItems from localStorage
    const storedCartItems = localStorage.getItem('cartItems');
    const cartItems = ref<Product[]>(storedCartItems ? JSON.parse(storedCartItems) : []);
    console.log('Loaded cartItems from localStorage:', cartItems.value);

    const storedFavoriteItems = localStorage.getItem('favoriteItems');
    const favoriteItems = ref<Product[]>(storedFavoriteItems ? JSON.parse(storedFavoriteItems) : []);
    console.log('Loaded favoriteItems from localStorage:', favoriteItems.value);

    // Watch for changes in cartItems and save to localStorage
    watch(cartItems, (newCartItems) => {
        localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        console.log('Saved cartItems to localStorage:', newCartItems);
    }, { deep: true });

    // Watch for changes in favoriteItems and save to localStorage
    watch(favoriteItems, (newFavoriteItems) => {
        localStorage.setItem('favoriteItems', JSON.stringify(newFavoriteItems));
        console.log('Saved favoriteItems to localStorage:', newFavoriteItems);
    }, { deep: true });

    // Helper function to compare product variants for cart operations
    const areProductVariantsEqual = (item1: Product, item2: Product) => {
        return (
            item1.title === item2.title &&
            item1.currentImage === item2.currentImage &&
            item1.selectedSize === item2.selectedSize &&
            item1.selectedColor === item2.selectedColor
        );
    };

    function addToCart(product: Product) {
        const existingItem = cartItems.value.find((item) =>
            areProductVariantsEqual(item, product)
        );

        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + (product.quantity || 1);
        } else {
            cartItems.value.push({ ...product, quantity: (product.quantity || 1) });
        }
    }

    function removeFromCart(itemToRemove: Product) {
        cartItems.value = cartItems.value.filter(item => !areProductVariantsEqual(item, itemToRemove));
    }

    function increaseQuantity(productToUpdate: Product) {
        const itemIndex = cartItems.value.findIndex((item) =>
            areProductVariantsEqual(item, productToUpdate)
        );

        if (itemIndex !== -1) {
            cartItems.value[itemIndex].quantity = (cartItems.value[itemIndex].quantity || 0) + 1;
        }
    }

    function decreaseQuantity(productToUpdate: Product) {
        const itemIndex = cartItems.value.findIndex((item) =>
            areProductVariantsEqual(item, productToUpdate)
        );

        if (itemIndex !== -1) {
            if ((cartItems.value[itemIndex].quantity || 0) > 1) {
                cartItems.value[itemIndex].quantity!--;
            } else {
                // If quantity is 1, remove the item entirely
                cartItems.value.splice(itemIndex, 1);
            }
        }
    }

    function addToFavorite(product: Product) {
        const existingItem = favoriteItems.value.find((item) =>
            areProductVariantsEqual(item, product)
        );
        if (!existingItem) {
            favoriteItems.value.push(product);
        }
    }

    function removeFromFavorite(itemToRemove: Product) {
        favoriteItems.value = favoriteItems.value.filter(item => !areProductVariantsEqual(item, itemToRemove));
    }
    const clearCart = () => {
        cartItems.value = [];
    };

    return {
        cartItems,
        favoriteItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        addToFavorite,
        removeFromFavorite,
        clearCart,
    };
});
