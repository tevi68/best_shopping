<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
        <div class="container mx-auto max-w-6xl">
            <!-- Header -->
            <div class="flex items-center justify-between mb-10">
                <div>
                    <h1 class="text-4xl font-bold text-gray-800">My Favorites</h1>
                    <p class="text-gray-500 mt-2">Your cherished items all in one place</p>
                </div>
                <div class="flex items-center space-x-4">
                    <span class="bg-pink-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-lg font-semibold shadow">
                        {{ cartAndFavoriteStore.favoriteItems.length }}
                    </span>
                </div>
            </div>

            <!-- Favorites Grid -->
            <div
                v-if="cartAndFavoriteStore.favoriteItems.length > 0"
                class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
                <div
                v-for="item in cartAndFavoriteStore.favoriteItems"
                :key="item.title"
                class="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                <div class="relative">
                    <img
                    :src="item.currentImage || item.image"
                    :alt="item.title"
                    class="w-full h-56 object-cover"
                    />
                    <!-- Remove from Favorites Button (Heart) -->
                    <button
                    @click="confirmRemoveFromFavorites(item)"
                    class="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-pink-100 transition-colors border border-pink-200"
                    title="Remove from favorites"
                    >
                    <i class="pi pi-heart-fill text-pink-500 text-xl"></i>
                    </button>
                </div>

                <div class="p-5">
                    <div class="flex justify-between items-start mb-2">
                    <h3 class="text-lg font-semibold text-gray-800 truncate" :title="item.title">
                        {{ item.title }}
                    </h3>
                    <span
                        class="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded"
                    >
                        {{ item.category }}
                    </span>
                    </div>

                    <div class="flex items-center justify-between mt-4">
                    <p class="text-xl font-bold text-indigo-600">{{ item.price }}</p>
                    <!-- Remove Button (Trash) -->
                    <button
                        class="p-button p-button-danger p-button-rounded p-2"
                        @click="confirmRemoveFromFavorites(item)"
                        title="Remove from favorites"
                    >
                        <i class="pi pi-trash text-lg"></i>
                    </button>
                    </div>
                </div>
                </div>
            </div>

            <!-- Empty State -->
            <div
                v-else
                class="flex flex-col items-center justify-center py-20 px-4 text-center"
            >
                <div class="bg-pink-100 p-6 rounded-full mb-6 shadow">
                <i class="pi pi-heart text-pink-500 text-6xl"></i>
                </div>
                <h2 class="text-2xl font-bold text-gray-800 mb-2">No favorites yet</h2>
                <p class="text-gray-600 max-w-md mx-auto">
                Items you add to your favorites will appear here. Start exploring to find things you love!
                </p>
                <router-link to="/" class="mt-6">
                <button class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors shadow">
                    Start Shopping
                </button>
                </router-link>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useCartAndFavoriteStore } from '../store/cartAndFavoriteStore';
import type { Product } from '../store/FeaturedProductStore';
import { useConfirm } from 'primevue/useconfirm';
import { useToast } from 'primevue/usetoast';

const cartAndFavoriteStore = useCartAndFavoriteStore();
const confirm = useConfirm();
const toast = useToast();

const confirmRemoveFromFavorites = (itemToRemove: Product) => {
    confirm.require({
        message: 'Are you sure you want to remove this item from your favorites?',
        header: 'Confirmation',
        icon: 'pi pi-exclamation-triangle',
        rejectClass: 'p-button-secondary p-button-outlined',
        rejectLabel: 'Cancel',
        acceptLabel: 'Remove',
        acceptClass: 'p-button-danger',
        accept: () => {
            cartAndFavoriteStore.removeFromFavorite(itemToRemove);
            toast.add({
                severity: 'success',
                summary: 'Removed',
                detail: 'Item removed from favorites successfully.',
                life: 3000,
            });
        },
    });
};
</script>

<style scoped>
/* Smooth transitions for all interactive elements */
button,
.hover\:-translate-y-1 {
  transition: all 0.3s ease;
}
</style>