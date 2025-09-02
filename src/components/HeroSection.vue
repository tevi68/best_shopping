<template>
    <div class="relative w-full overflow-hidden bg-gray-100 h-[400px] lg:h-[500px]">
        <div 
            v-for="(slide, index) in slides" 
            :key="index" 
            class="absolute inset-0 transition-all duration-700 ease-in-out"
            :class="{'opacity-100': index === currentSlide, 'opacity-0': index !== currentSlide}"
            :style="{'background-image': `url(${slide.image})`, 'background-size': 'cover', 'background-position': 'center'}"
        >
        </div>

        <!-- Navigation Buttons -->
        <button 
            @click="prevSlide" 
            class="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-30 text-white p-3 rounded-full hover:bg-opacity-70 transition duration-300 focus:outline-none"
        >
            <i class="pi pi-angle-left text-2xl"></i>
        </button>
        <button 
            @click="nextSlide" 
            class="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-30 text-white p-3 rounded-full hover:bg-opacity-70 transition duration-300 focus:outline-none"
        >
            <i class="pi pi-angle-right text-2xl"></i>
        </button>

        <!-- Pagination Dots -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
            <span 
                v-for="(_slide, index) in slides" 
                :key="index" 
                @click="currentSlide = index"
                class="block w-3 h-3 rounded-full cursor-pointer transition-colors duration-300"
                :class="{'bg-green-500': index === currentSlide, 'bg-gray-400': index !== currentSlide}"
            ></span>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const currentSlide = ref(0);
const slides = ref([
    {
        image: 'https://i.pinimg.com/736x/18/a4/9f/18a49f35bab36eac45d8f5f7a931294d.jpg',
    },
    {
        image: 'https://i.pinimg.com/1200x/b5/57/f6/b557f66f22b178ba767d2fbdb7df67ed.jpg',
    },
    {
        image: 'https://i.pinimg.com/1200x/4a/c1/a7/4ac1a7f138c50713c6c541f420f1d8fe.jpg',
    }
]);

const nextSlide = () => {
    currentSlide.value = (currentSlide.value + 1) % slides.value.length;
};

const prevSlide = () => {
    currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length;
};

let slideInterval: number | undefined;

onMounted(() => {
    slideInterval = setInterval(nextSlide, 5000);
});

onUnmounted(() => {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
});
</script>

<style scoped>
/* Tailwind handles most of it */
</style>
