<template>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div v-if="product" class="flex flex-col lg:flex-row gap-6">
            <!-- Product Images (Left Column) -->
            <div class="w-full lg:w-1/2 flex flex-row items-start gap-4">
                <div class="flex flex-col space-y-2">
                    <img
                        v-for="(img, i) in [product.image, product.backImage].filter(Boolean)"
                        :key="i"
                        :src="img"
                        @click="product.currentImage = img"
                        class="w-20 h-20 object-cover cursor-pointer hover:border-blue-500"
                    />
                </div>
                <div class="relative w-full h-96 overflow-hidden group">
                    <img :src="product.currentImage || product.image" :alt="product.title" class="w-full h-full object-contain transform transition-transform duration-300 group-hover:scale-125"/>
                    <button @click="prevImage" class="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>
                    </button>
                    <button @click="nextImage" class="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5 15.75 12l-7.5 7.5" /></svg>
                    </button>
                </div>
            </div>

            <!-- Product Details (Right Column) -->
            <div class="w-full lg:w-1/2">
                <div class="text-sm text-gray-500 mb-2">
                    <router-link to="/" class="hover:underline">Home</router-link> /
                    <router-link :to="{ name: 'Products', query: { category: product.category.toLowerCase() } }" class="hover:underline">
                        {{ product.category }}
                    </router-link> /
                    {{ product.title }}
                </div>
                <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ product.title }}</h1>
                <p class="text-xl font-bold text-green-600 mb-4">{{ product.price }}</p>
                <p class="text-gray-700 mb-6">{{ product.description }}</p>

                <!-- Size Options -->
                <div v-if="productSizes.length > 0" class="mb-4">
                    <span class="font-semibold text-gray-700 mr-2">Size:</span>
                    <button
                        v-for="size in productSizes"
                        :key="size"
                        @click="selectedSize = size"
                        :class="['px-3 py-1 border rounded-md mr-2', selectedSize === size ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-700']"
                    >
                        {{ size }}
                    </button>
                </div>

                <!-- Color Options -->
                <div v-if="productColors.length > 0" class="mb-4">
                    <span class="font-semibold text-gray-700 mr-2">Color:</span>
                    <button
                        v-for="color in productColors"
                        :key="color"
                        @click="selectedColor = color" 
                        :class="['w-6 h-6 rounded-full mr-2 border', selectedColor === color ? 'border-blue-500' : 'border-gray-300']"
                        :style="{ backgroundColor: color.toLowerCase() }"
                    >
                    </button>
                </div>

                <!-- Brand -->
                <div v-if="productBrand" class="text-sm text-gray-700 mb-4">
                    <span class="font-semibold">Brand:</span> {{ productBrand }}
                </div>

                <!-- Quantity and Add to Cart -->
                <div class="flex items-center space-x-4 mb-6">
                    <div class="flex items-center border rounded-md">
                        <button @click="decreaseQuantity" class="px-3 py-1 border-r text-gray-700">-</button>
                        <span class="px-4 py-1">{{ quantity }}</span>
                        <button @click="increaseQuantity" class="px-3 py-1 border-l text-gray-700">+</button>
                    </div>
                    <button class="bg-black hover:bg-gray-800 text-white py-2 px-4 flex-grow"
                        @click="product && cartAndFavoriteStore.addToCart({
                            ...product,
                            currentImage: product.currentImage || product.image,
                            selectedSize: selectedSize,
                            selectedColor: selectedColor
                        })">ADD TO CART</button>
                </div>

                <!-- Additional Actions -->
                <div class="flex items-center space-x-4 text-gray-600 text-sm mb-6">
                    <a href="#" class="flex items-center hover:text-blue-500"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 mr-1"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h18" /></svg> Add to compare</a>
                    <button @click="product && cartAndFavoriteStore.addToFavorite({ ...product, currentImage: product.currentImage || product.image })" class="flex items-center hover:text-red-500"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 mr-1"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.815 3 8.25c0 7.219 2.912 11.076 9 15 6.088-3.924 9-7.781 9-15Z" /></svg> Add to wishlist</button>
                    <a href="#" class="flex items-center hover:text-gray-900"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 mr-1"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 9l-5.25 2.25m-10.5 0L1.5 9l5.25-2.25m7.5 10.5L22.5 15l-5.25-2.25m-10.5 0L1.5 15l5.25 2.25m7.5-6L12 18.75l-2.25-6.75m4.5 0 2.25 6.75L12 18.75m0 0 2.25 6.75L12 18.75m0 0-2.25-6.75L12 18.75m0 0-2.25-6.75L12 18.75" /></svg> Size Guide</a>
                </div>

                <!-- SKU and Category -->
                <div class="text-sm text-gray-700 mb-2">
                    <span class="font-semibold">SKU:</span> {{ product.sku }}
                </div>
                <div class="text-sm text-gray-700 mb-6">
                    <span class="font-semibold">Category:</span> {{ product.category }}
                </div>

                <!-- Social Share -->
                <div class="flex items-center space-x-2 text-gray-600">
                    <span class="font-semibold">Share:</span>
                    <a href="#" class="hover:text-blue-600"><i class="pi pi-facebook"></i></a>
                    <a href="#" class="hover:text-blue-400"><i class="pi pi-twitter"></i></a>
                    <a href="#" class="hover:text-red-600"><i class="pi pi-pinterest"></i></a>
                    <a href="#" class="hover:text-blue-800"><i class="pi pi-linkedin-in"></i></a>
                    <a href="#" class="hover:text-gray-900"><i class="pi pi-envelope"></i></a>
                </div>
                <!-- Shipping Information -->
                <div class="mt-12 p-6 bg-white rounded-sm shadow-sm max-w-xl">
                    <div class="flex justify-between items-center mb-4">
                        <h2 class="text-xl font-bold text-gray-900">Shipping</h2>
                        <button @click="toggleShippingDetails" class="text-gray-500 hover:text-gray-700">
                            <svg v-if="showShippingDetails" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                            </svg>
                            <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>
                    </div>
                    <div v-if="showShippingDetails" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div class="flex items-center space-x-3">
                            <div class="p-3 rounded-full bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-gray-600">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.5 6.75-4.5 4.5m0 0-4.5-4.5m4.5 4.5v10.5m6-15H6a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 6 21h12a2.25 2.25 0 0 0 2.25-2.25V9.75M18.75 9H12.75" />
                                </svg>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Discount</p>
                                <p class="font-semibold text-gray-800">Disc 50%</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <div class="p-3 rounded-full bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-gray-600">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                                </svg>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Package</p>
                                <p class="font-semibold text-gray-800">Regular Package</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <div class="p-3 rounded-full bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-gray-600">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12V12Zm.375 0h.008v.008h-.008V12Zm-.375 3h.008v.008H12V15Zm.375 0h.008v.008h-.008V15Zm-.375 3h.008v.008H12V18Zm.375 0h.008v.008h-.008V18Z" />
                                </svg>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Delivery Time</p>
                                <p class="font-semibold text-gray-800">3-4 Working Days</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3">
                            <div class="p-3 rounded-full bg-gray-100">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6 text-gray-600">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6.375a3 3 0 0 0 3-3V11.25m-18 0h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m9.75 0V9a2.25 2.25 0 0 0-2.25-2.25M8.25 18.75h-.008v.008H8.25v-.008ZM12 18.75h-.008v.008H12v-.008ZM16.5 18.75h-.008v.008H16.5v-.008Z" />
                                </svg>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Estimation Arrive</p>
                                <p class="font-semibold text-gray-800">10 - 12 October 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>


        <!-- Related Items Section is kept separate for now, as it's not a tab in the image -->
        <section class="mt-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Related Items</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                <div
                    v-for="(relatedProduct, index) in relatedProducts"
                    :key="index"
                    class="overflow-hidden transform transition duration-300 hover:scale-105 relative product-card"
                    @click="showProductDetail(relatedProduct)"
                    @mouseover="relatedProduct.currentImage = relatedProduct.backImage"
                    @mouseleave="relatedProduct.currentImage = relatedProduct.image"
                >
                    <div v-if="relatedProduct.onShop" class="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">SALE</div>
                    <div v-if="relatedProduct.isNew" class="absolute top-2 right-2 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">NEW</div>
                    <div v-if="relatedProduct.soldOut" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-700 text-white text-sm font-semibold px-4 py-2 rounded-full z-10">SOLD OUT</div>

                    <div class="product-image-wrapper">
                        <img :src="relatedProduct.currentImage || relatedProduct.image" :alt="relatedProduct.title" class="w-full h-64 object-cover"/>
                        <div class="absolute top-2 right-2 text-gray-600 compare-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h18" /><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 3 21 7.5m0 0L16.5 12M21 7.5H3" /></svg>
                        </div>
                        <div class="absolute bottom-4 right-4 bg-white h-12 w-12 rounded-full shadow-md cursor-pointer flex items-center justify-center"
                            @click.stop="cartAndFavoriteStore.addToCart(relatedProduct)">
                            <i class="pi pi-cart-arrow-down text-gray-700" style="font-size: 26px;"></i>
                        </div>
                    </div>
                    
                    <div class="p-4 flex flex-col items-right text-left">
                        <h3 class="text-lg font-semibold text-gray-800 mb-1">{{ relatedProduct.title }}</h3>
                        <p class="text-md font-bold mb-4">{{ relatedProduct.price }}</p>
                        <div class="flex items-center mb-2">
                            <!-- Star Rating -->
                            <template v-for="i in 5" :key="i">
                                <svg
                                    v-if="i <= relatedProduct.rating"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    class="w-4 h-4 text-black"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.45c1.135.094 1.581 1.577.64 2.373l-4.18 3.712 1.283 5.307c.23.995-.70 1.766-1.666 1.231l-4.52-2.733-4.52 2.733c-.966.535-1.896-.236-1.666-1.23l1.283-5.308-4.18-3.712c-.94-.796-.493-2.279.64-2.373l5.404-.45-2.082-5.007Z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                                <svg
                                    v-else
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke-width="1.5"
                                    stroke="currentColor"
                                    class="w-4 h-4 text-black"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.11 5.516.444a.563.563 0 0 1 .3 1.001l-4.322 3.844 1.108 5.145a.563.563 0 0 1-.842.61l-4.725-2.885-4.725 2.885a.563.563 0 0 1-.842-.61l1.108-5.146-4.322-3.844a.563.563 0 0 1 .3-1.001l5.517-.444 2.125-5.11Z"
                                    />
                                </svg>
                            </template>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <h2 class="text-2xl font-bold text-gray-900 mb-6 mt-10">More to Love</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div
                v-for="(loveItem, index) in moreToLoveItems"
                :key="index"
                class="overflow-hidden transform transition duration-300 hover:scale-105 relative product-card"
                @click="showProductDetail(loveItem)"
                @mouseover="loveItem.currentImage = loveItem.backImage"
                @mouseleave="loveItem.currentImage = loveItem.image"
            >
                <div v-if="loveItem.onShop" class="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">SALE</div>
                <div v-if="loveItem.isNew" class="absolute top-2 right-2 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">NEW</div>
                <div v-if="loveItem.soldOut" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-700 text-white text-sm font-semibold px-4 py-2 rounded-full z-10">SOLD OUT</div>

                <div class="product-image-wrapper">
                    <img :src="loveItem.currentImage || loveItem.image" :alt="loveItem.title" class="w-full h-64 object-cover"/>
                    <div class="absolute top-2 right-2 text-gray-600 compare-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h18" /><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 3 21 7.5m0 0L16.5 12M21 7.5H3" /></svg>
                    </div>
                    <div class="absolute bottom-4 right-4 bg-white h-12 w-12 rounded-full shadow-md cursor-pointer flex items-center justify-center"
                        @click.stop="cartAndFavoriteStore.addToCart(loveItem)">
                        <i class="pi pi-cart-arrow-down text-gray-700" style="font-size: 26px;"></i>
                    </div>
                </div>
                
                <div class="p-4 flex flex-col items-right text-left">
                    <h3 class="text-lg font-semibold text-gray-800 mb-1">{{ loveItem.title }}</h3>
                    <p class="text-md font-bold mb-4">{{ loveItem.price }}</p>
                    <div class="flex items-center mb-2">
                        <!-- Star Rating -->
                        <template v-for="i in 5" :key="i">
                            <svg
                                v-if="i <= loveItem.rating"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                class="w-4 h-4 text-black"
                            >
                                <path
                                    fill-rule="evenodd"
                                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.45c1.135.094 1.581 1.577.64 2.373l-4.18 3.712 1.283 5.307c.23.995-.70 1.766-1.666 1.231l-4.52-2.733-4.52 2.733c-.966.535-1.896-.236-1.666-1.23l1.283-5.308-4.18-3.712c-.94-.796-.493-2.279.64-2.373l5.404-.45-2.082-5.007Z"
                                    clip-rule="evenodd"
                                />
                            </svg>
                            <svg
                                v-else
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.5"
                                stroke="currentColor"
                                class="w-4 h-4 text-black"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.11 5.516.444a.563.563 0 0 1 .3 1.001l-4.322 3.844 1.108 5.145a.563.563 0 0 1-.842.61l-4.725-2.885-4.725 2.885a.563.563 0 0 1-.842-.61l1.108-5.146-4.322-3.844a.563.563 0 0 1 .3-1.001l5.517-.444 2.125-5.11Z"
                                />
                            </svg>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watchEffect, watch, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { products, type Product } from '../store/FeaturedProductStore';
import { useCartAndFavoriteStore } from '../store/cartAndFavoriteStore';

const route = useRoute();
const router = useRouter();

const product = ref<Product | null>(null);
const selectedSize = ref<string | null>(null);
const quantity = ref<number>(1);
const currentImageIndex = ref<number>(0);
const showShippingDetails = ref<boolean>(true); // Initially expanded

// New reactive variables for product details
const productColors = ref<string[]>([]);
const productSizes = ref<string[]>([]);
const productBrand = ref<string | null>(null);
const cartAndFavoriteStore = useCartAndFavoriteStore();
const selectedColor = ref<string | null>(null);

const relatedProducts = computed(() => {
    if (!product.value) return [];
    return products.value.filter(p => 
        p.category === product.value?.category && 
        p.title !== product.value?.title
    ).slice(0, 12);
});


const moreToLoveItems = computed(() => {
    if (!product.value) return [];
    return products.value.filter(p => 
        p.title !== product.value?.title &&
        !relatedProducts.value.some(rp => rp.title === p.title)
    ).slice(0, 12);
});

const availableImages = computed(() => {
    if (!product.value) return [];
    return [product.value.image, product.value.backImage].filter(Boolean);
});

watchEffect(() => {
    const productId = route.params.id as string;
    if (productId) {
        const foundProduct = products.value.find(p => p.title.toLowerCase().replace(/\s/g, '-') === productId);
        if (foundProduct) {
            product.value = { ...foundProduct, currentImage: foundProduct.image };
            selectedSize.value = null;
            quantity.value = 1;
            currentImageIndex.value = 0; // Reset index when product changes

            // Set product details from route params or product data
            productColors.value = (route.params.colors as string[]) || foundProduct.colors || [];
            productSizes.value = (route.params.sizes as string[]) || foundProduct.sizes || [];
            productBrand.value = (route.params.brand as string) || foundProduct.brand || null;
        } else {
            product.value = null;
        }
    }
});

watch(currentImageIndex, (newIndex) => {
    if (product.value && availableImages.value[newIndex]) {
        product.value.currentImage = availableImages.value[newIndex];
    }
});

const toggleShippingDetails = () => {
    showShippingDetails.value = !showShippingDetails.value;
};

const increaseQuantity = () => {
    if (product.value) {
        quantity.value++;
    }
};

const decreaseQuantity = () => {
    if (product.value && quantity.value > 1) {
        quantity.value--;
    }
};

const nextImage = () => {
    if (availableImages.value.length > 0) {
        currentImageIndex.value = (currentImageIndex.value + 1) % availableImages.value.length;
    }
};

const prevImage = () => {
    if (availableImages.value.length > 0) {
        currentImageIndex.value = (currentImageIndex.value - 1 + availableImages.value.length) % availableImages.value.length;
    }
};

const showProductDetail = (product: Product) => {
    router.push({ name: 'ProductDetail', params: { id: product.title.toLowerCase().replace(/\s/g, '-') } });
};

</script>

<style scoped>
/* Add any component-specific styles here, if not handled by Tailwind */

</style>