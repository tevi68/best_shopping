<template>
    <section class="py-10 bg-gray-50 overflow-auto">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Section Header -->
            <div class="text-center mb-12">
                <h4 class="text-sm font-semibold tracking-widest text-gray-600 uppercase mb-2">
                    Shop Our Top Picks
                </h4>
                <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                    Explore Amazing Collections
                </h2>
                <h3 class="text-lg text-gray-600 max-w-2xl mx-auto">
                    Discover unique items and styles that perfectly fit your taste.
                </h3>
            </div>

            <!-- Categories Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <!-- Category Card -->
                <div
                    v-for="(category, index) in categories"
                    :key="index"
                    class="bg-white shadow-md overflow-hidden group relative transform transition duration-300 hover:scale-105 hover:shadow-xl"
                >
                    <!-- Image Slider -->
                    <div class="relative category-image-wrapper">
                        <div class="relative overflow-hidden h-56">
                            <!-- Images -->
                            <div 
                                v-for="(img, imgIndex) in category.images" 
                                :key="imgIndex"
                                class="absolute inset-0 w-full h-full transition-opacity duration-500"
                                :class="{'opacity-100': category.currentImageIndex === imgIndex, 'opacity-0': category.currentImageIndex !== imgIndex}"
                            >
                                <img
                                    :src="img"
                                    :alt="`${category.name} image ${imgIndex + 1}`"
                                    class="w-full h-full object-cover"
                                />
                            </div>
                            
                            <!-- Navigation Arrows -->
                            <button 
                                v-if="category.images.length > 1"
                                @click="prevImage(index)"
                                class="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
                                aria-label="Previous image"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button 
                                v-if="category.images.length > 1"
                                @click="nextImage(index)"
                                class="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
                                aria-label="Next image"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                            
                            <!-- Image Indicators -->
                            <div v-if="category.images.length > 1" class="absolute bottom-2 left-0 right-0 flex justify-center space-x-2">
                                <button
                                    v-for="(_img, indicatorIndex) in category.images"
                                    :key="indicatorIndex"
                                    @click="setImage(index, indicatorIndex)"
                                    class="w-2 h-2 rounded-full transition-all"
                                    :class="{'bg-white': category.currentImageIndex === indicatorIndex, 'bg-white bg-opacity-50': category.currentImageIndex !== indicatorIndex}"
                                    :aria-label="`View image ${indicatorIndex + 1}`"
                                ></button>
                            </div>
                        </div>
                    </div>

                    <!-- Content -->
                    <div class="p-5 text-center">
                        <div class="flex flex-col items-center gap-3">
                            <h3 class="text-2xl font-bold category-title-overlay">
                                {{ category.name }}
                            </h3>
                            <p class="text-sm text-gray-600 category-description-overlay">
                                {{ category.description }}
                            </p>
                            <p class="text-sm text-gray-500">
                                {{ category.products }} products
                            </p>

                            <div class="flex gap-3 mt-2">
                                <!-- Shop Now -->
                                <button class="bg-black hover:bg-gray-800 text-white text-sm px-4 py-2 transition duration-300">Shop Now </button>

                                <!-- Share -->
                                <button class="bg-black hover:bg-gray-800 text-white text-sm px-4 py-2 transition duration-300" title="Share"> 
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Define category interface
interface Category {
  name: string;
  products: number;
  images: string[];
  description: string;
  currentImageIndex: number;
}

// Initialize categories with multiple images
const categories = ref<Category[]>([
    {
        name: "Electronics",
        products: 120,
        images: [
            "https://i.pinimg.com/736x/03/3e/de/033edee629f79927a9dab40144fd841d.jpg",
            "https://images.unsplash.com/photo-1468495244123-6c6c332eeece",
            "https://images.unsplash.com/photo-1498049794561-7780e7231661"
        ],
        description: "Explore the latest gadgets and accessories.",
        currentImageIndex: 0
    },
    {
        name: "Fashion",
        products: 85,
        images: [
            "https://i.pinimg.com/736x/81/cc/e7/81cce76bbab73f51c76516ac6d3cb0a7.jpg",
            "https://images.unsplash.com/photo-1483985988355-763728e1935b",
            "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0"
        ],
        description: "Trendy apparel for every season and occasion.",
        currentImageIndex: 0
    },
    {
        name: "Home Goods",
        products: 150,
        images: [
            "https://i.pinimg.com/736x/54/6d/c4/546dc46eb0510b4adb65bbcedd64dd21.jpg",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
            "https://images.unsplash.com/photo-1513694203232-719a280e022f"
        ],
        description: "Furnish your home with our stylish and functional products.",
        currentImageIndex: 0
    },
    {
        name: "Books",
        products: 90,
        images: [
            "https://i.pinimg.com/1200x/86/c5/30/86c5307d0f9513b59956acefd3b4acd0.jpg",
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
            "https://images.unsplash.com/photo-1541963463532-d68292c34b19"
        ],
        description: "Dive into a world of knowledge and imagination.",
        currentImageIndex: 0
    },
]);

// Function to navigate to the next image
const nextImage = (index: number) => {
    const category = categories.value[index];
    category.currentImageIndex = (category.currentImageIndex + 1) % category.images.length;
};

// Function to navigate to the previous image
const prevImage = (index: number) => {
    const category = categories.value[index];
    category.currentImageIndex = (category.currentImageIndex - 1 + category.images.length) % category.images.length;
};

// Function to set a specific image
const setImage = (index: number, imageIndex: number) => {
    categories.value[index].currentImageIndex = imageIndex;
};
</script>

<style scoped>
.category-image-wrapper {
    position: relative;
}

/* Hover effect for navigation arrows */
.category-image-wrapper button {
    opacity: 0;
    transition: opacity 0.3s ease;
}

.category-image-wrapper:hover button {
    opacity: 1;
}

/* Touch devices will show buttons without hover */
@media (hover: none) {
    .category-image-wrapper button {
        opacity: 1;
    }
}
</style>