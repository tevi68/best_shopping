<template>
    <section class="py-8 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h4 class="text-sm font-semibold tracking-widest text-gray-600 uppercase text-center mb-2">
                WOODEN ACCESSORIES
            </h4>

            <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-4">
                FEATUREED PRODUCTS
            </h2>

            <h3 class="text-lg text-gray-600 text-center max-w-2xl mx-auto">
                Visit our shop to see amazing creations from our designers.
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 py-10">
                <!-- Loop through products -->
                <div
                    v-for="(product, index) in filteredProducts"
                    :key="index"
                    class="overflow-hidden transform transition duration-300 hover:scale-105 relative"
                    @mouseover="product.currentImage = product.backImage"
                    @mouseleave="product.currentImage = product.image"
                >
                    <div v-if="product.onProduct" class="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        SALE
                    </div>
                    <div class="product-image-wrapper">
                        <img
                            :src="product.currentImage || product.image"
                            :alt="product.title"
                            class="w-full h-64 object-cover"
                            @click="showProductDetail(product)"
                        />
                        <div class="absolute top-2 right-2 text-gray-600 compare-icon">
                            <!-- Compare Icon -->
                            <i class="pi pi-arrow-right-arrow-left text-xl"></i>
                        </div>
                        <div class="absolute top-48 right-4 bg-white h-12 w-12 rounded-full shadow-md cursor-pointer flex items-center justify-center hover:bg-yellow-200"
                            @click.stop="cartAndFavoriteStore.addToCart(product)">
                            <i class="pi pi-cart-arrow-down text-gray-700" style="font-size: 26px;"></i>
                        </div>

                    </div>
                    <div class="p-4 flex flex-col items-right text-left">
                        <h3 class="text-lg font-semibold text-gray-800 mb-1">
                            {{ product.title }}
                        </h3>
                        <!-- <p class="text-sm text-gray-500 mb-2">
                            {{ product.category }}
                        </p> -->
                        <div class="flex items-center mb-2">
                            <!-- Star Rating -->
                            <template v-for="i in 5" :key="i">
                                <svg
                                    v-if="i <= product.rating"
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

                        <p class="text-md font-bold mb-4">
                            {{ product.price }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <!-- Pagination -->
        <div v-if="filteredProducts.length > 0" class="flex justify-center items-center space-x-2 mt-8">
            <Paginator :rows="productsPerPage" :totalRecords="filteredProducts.length" :pageLinkSize="5" v-model:first="paginatorFirst" />
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import { useRouter } from 'vue-router';
import { products, type Product } from '../store/FeaturedProductStore';
import { useCartAndFavoriteStore } from '../store/cartAndFavoriteStore';

const localProducts = ref<Product[]>(products.value);
const router = useRouter();
const cartAndFavoriteStore = useCartAndFavoriteStore();

const props = defineProps({
    category: { type: String, default: null },
    showOnProductOnly: { type: Boolean, default: false } // New prop to control on-product display
});

const filteredProducts = computed(() => {
    let filtered = localProducts.value;
    if (props.showOnProductOnly) {
        filtered = filtered.filter(p => p.onProduct);
    } else if (!props.showOnProductOnly && props.category === null) {
        filtered = filtered.filter(p => !p.onProduct);
    }
    return filtered;
});
const productsPerPage = ref(9);
const paginatorFirst = ref(0);
const filterProducts = () => {
    if (props.category) {
        localProducts.value = products.value.filter(p => p.category.toLowerCase() === props.category.toLowerCase());
    }
};

onMounted(() => {
    filterProducts();
    localProducts.value.forEach(product => {
        product.currentImage = product.image;
    });
});

watch(() => props.category, () => {
    filterProducts();
});

const showProductDetail = (product: Product) => {
    const productSlug = product.title.toLowerCase().replace(/\s/g, '-');
    router.push({ name: 'ProductDetail', params: { id: productSlug } });
};
</script>

<style scoped>
</style>
