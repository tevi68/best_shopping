<template>
    <div class="container mx-auto px-4 pt-8 pb-8">
        <div class="flex flex-col lg:flex-row gap-8">
            <!-- Sidebar Filters -->
            <aside class="lg:w-1/4 bg-white p-6">
                <h3 class="text-lg font-bold mb-4">FILTER BY PRICE</h3>
                <div class="mb-6">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-gray-700">Price: ${{ minPrice }} - ${{ maxPrice }}</span>
                        <button @click="applyPriceFilter" class="bg-gray-200 text-gray-800 px-3 py-1 rounded-md hover:bg-gray-300">FILTER</button>
                    </div>
                    <Slider v-model="priceRange" range :min="0" :max="8200" class="w-full" />
                </div>

                <h3 class="text-lg font-bold mb-4">FILTER BY COLOR</h3>
                <div class="mb-6 space-y-2">
                    <div v-for="color in colors" :key="color.name" class="flex items-center text-gray-700">
                        <Checkbox :id="color.name" :name="color.name" :value="color.name" v-model="selectedColors" class="mr-2" />
                        <label :for="color.name" class="ml-2 cursor-pointer">{{ color.name }}</label>
                        <span class="ml-auto text-gray-500 text-sm">({{ color.count }})</span>
                    </div>
                </div>

                <h3 class="text-lg font-bold mb-4">FILTER BY SIZE</h3>
                <div class="mb-6 space-y-2">
                    <div v-for="size in sizes" :key="size.name" class="flex items-center text-gray-700">
                        <Checkbox :id="size.name" :name="size.name" :value="size.name" v-model="selectedSizes" class="mr-2" />
                        <label :for="size.name" class="ml-2 cursor-pointer">{{ size.name }}</label>
                        <span class="ml-auto text-gray-500 text-sm">({{ size.count }})</span>
                    </div>
                </div>

                <h3 class="text-lg font-bold mb-4">FILTER BY BRAND</h3>
                <div class="mb-6">
                    <InputText type="text" placeholder="Search Brand" class="w-full mb-4" v-model="brandSearchQuery" />
                    <div class="grid grid-cols-2 gap-2 mt-4">
                        <img
                            v-for="brandItem in displayedBrands"
                            :key="brandItem.name"
                            :src="brandItem.logo"
                            :alt="brandItem.name"
                            class="w-full h-auto object-contain cursor-pointer"
                            :class="{'border-2 border-blue-500': selectedBrands.includes(brandItem.name)}"
                            @click="toggleBrandFilter(brandItem.name)"
                        />
                    </div>
                </div>

                <h3 class="text-lg font-bold mb-4">PRODUCT STATUS</h3>
                <div class="mb-6 space-y-2">
                    <div class="flex items-center text-gray-700">
                        <Checkbox inputId="onShop" name="onShop" v-model="onShopFilter" :binary="true" class="mr-2" />
                        <label for="onShop" class="ml-2 cursor-pointer">On Shop</label>
                    </div>
                    <div class="flex items-center text-gray-700">
                        <Checkbox inputId="inStock" name="inStock" v-model="inStock" :binary="true" class="mr-2" />
                        <label for="inStock" class="ml-2 cursor-pointer">In stock</label>
                    </div>
                </div>

                <h3 class="text-lg font-bold mb-4">TOP PAYMENT BANK</h3>
                <div class="space-y-4">
                    <div v-for="product in topBank" :key="product.title" class="flex items-center space-x-4">
                        <img :src="product.image" :alt="product.title" class="w-16 h-16 object-cover rounded-md"/>
                        <div>
                            <h4 class="text-gray-800 font-semibold">{{ product.title }}</h4>
                        </div>
                    </div>
                </div>
            </aside>

            <!-- Main Content - Product Grid -->
            <main class="lg:w-3/4">
                <div class="flex justify-between items-center mb-6 p-4">
                    <div class="text-sm text-gray-600">
                        <router-link to="/" class="text-gray-600">Home</router-link> / <router-link to="/shop" class="text-gray-600">Shop</router-link>
                    </div>
                    <div class="flex items-center space-x-4">
                        <span>Show:</span>
                        <Dropdown v-model="productsPerPage" :options="[9, 12, 18, 24]" placeholder="Select" class="w-24" />
                        <div class="flex space-x-2">
                            <button @click="viewMode = 'grid'" class="p-2 border rounded-md" :class="{'border-black': viewMode === 'grid'}">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25A2.25 2.25 0 0 1 10.5 15.75v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V15.75ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 15.75v2.25A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25V15.75Z" />
                                </svg>
                            </button>
                            <button @click="viewMode = 'list'" class="p-2 border rounded-md" :class="{'border-black': viewMode === 'list'}">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 12h16.5M3.75 18h16.5M3.75 6h16.5" />
                                </svg>
                            </button>
                        </div>
                        <Dropdown v-model="sortOrder" :options="sortOptions" optionLabel="name" optionValue="value" placeholder="Default sorting" class="w-48" />
                    </div>
                </div>

                <div v-if="loading" class="w-full">
                    <!-- Header Skeleton -->
                    <div class="flex justify-between items-center mb-6 animate-pulse">
                        <div class="h-8 w-40 bg-gray-200 rounded-lg"></div>
                        <div class="h-8 w-24 bg-gray-200 rounded-lg"></div>
                    </div>

                    <!-- Grid Skeleton for Products -->
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        <div v-for="i in 8" :key="i" class="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
                        <!-- Image Skeleton -->
                        <div class="h-40 bg-gray-200"></div>
                            <div class="p-4 space-y-3">
                                <div class="h-4 w-3/4 bg-gray-200 rounded"></div>
                                <div class="h-4 w-1/2 bg-gray-200 rounded"></div>
                                <div class="flex justify-between items-center pt-2">
                                    <div class="h-6 w-16 bg-gray-200 rounded-full"></div>
                                    <div class="h-6 w-10 bg-gray-200 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Center Spinner for UX -->
                    <div class="flex flex-col items-center justify-center mt-12">
                        <ProgressSpinner
                            style="width:50px;height:50px"
                            strokeWidth="6"
                            fill="transparent"
                            animationDuration=".7s"
                            aria-label="Loading Products"
                        />
                        <p class="mt-4 text-lg font-medium text-gray-600 animate-pulse">
                            Loading awesome products...
                        </p>
                    </div>
                </div>

                <div v-else-if="filteredProducts.length > 0" :class="viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6' : 'flex flex-col gap-6'">
                    <div v-for="(product, index) in paginatedProducts" :key="index" :class="viewMode === 'grid' ? 'overflow-hidden transform transition duration-300 hover:scale-105 relative product-card' : 'bg-white rounded-lg shadow-md overflow-hidden flex flex-row items-center gap-4 p-4'"
                        @mouseover="product.currentImage = product.backImage"
                        @mouseleave="product.currentImage = product.image"
                    >
                        <div v-if="product.onShop && viewMode === 'grid'" class="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">SALE</div>
                        <div v-if="product.isNew && viewMode === 'grid'" class="absolute top-2 right-2 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">NEW</div>
                        <div v-if="product.soldOut && viewMode === 'grid'" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-700 text-white text-sm font-semibold px-4 py-2 rounded-full z-10">SOLD OUT</div>
                        <div :class="viewMode === 'grid' ? 'product-image-wrapper' : 'w-32 h-32 flex-shrink-0'">
                            <img :src="product.currentImage || product.image" :alt="product.title" :class="viewMode === 'grid' ? 'w-full h-64 object-cover' : 'w-full h-full object-contain'" @click="showProductDetail(product)"/>
                            <div v-if="viewMode === 'grid'" class="absolute top-2 right-2 text-gray-600 compare-icon">
                                <i class="pi pi-arrow-right-arrow-left text-xl"></i>
                            </div>

                            <div v-if="viewMode === 'grid'" class="absolute bottom-4 right-4 bg-white h-12 w-12 rounded-full shadow-md cursor-pointer flex items-center justify-center hover:bg-yellow-200"
                                @click="cartAndFavoriteStore.addToCart(product)">
                                <i class="pi pi-cart-arrow-down text-gray-700" style="font-size: 26px;"></i>
                            </div>
                        </div>
                        <div :class="viewMode === 'grid' ? 'p-4 flex flex-col items-right text-left' : 'flex-1 flex flex-col'">
                            <h3 class="text-lg font-semibold text-gray-800 mb-1">{{ product.title }}</h3>
                            <p class="text-md font-bold mb-4">{{ product.price }}</p>
                            <div class="flex items-center mb-2">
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
                        </div>
                    </div>
                </div>
                <div v-else class="flex flex-col items-center justify-center py-12 bg-white rounded-lg shadow-md">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 class="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
                    <p class="text-gray-500 text-center">There are no products available in the shop at the moment.</p>
                </div>

                <!-- Pagination -->
                <div v-if="filteredProducts.length > 0" class="flex justify-center items-center space-x-2 mt-8">
                    <Paginator :rows="productsPerPage" :totalRecords="filteredProducts.length" :pageLinkSize="5" v-model:first="paginatorFirst" />
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { products, type Product } from '../store/FeaturedProductStore';
import { useCartAndFavoriteStore } from '../store/cartAndFavoriteStore';

const router = useRouter();
const cartAndFavoriteStore = useCartAndFavoriteStore();

const minPrice = ref(0);
const maxPrice = ref(8200);
const priceRange = ref([minPrice.value, maxPrice.value]);
watch(priceRange, (newValue) => {
    minPrice.value = newValue[0];
    maxPrice.value = newValue[1];
});

const selectedColors = ref<string[]>([]);
const selectedSizes = ref<string[]>([]);
const selectedBrands = ref<string[]>([]);
const onShopFilter = ref(false);
const inStock = ref(false);
const loading = ref(false);

const colors = ref([
    { name: 'Black', hex: '#000000', count: 30 },
    { name: 'Blue', hex: '#0000FF', count: 20 },
    { name: 'Brown', hex: '#A52A2A', count: 24 },
    { name: 'Gray', hex: '#808080', count: 18 },
    { name: 'Green', hex: '#008000', count: 25 },
]);

const sizes = ref([
    { name: 'XS', count: 12 },
    { name: 'S', count: 17 },
    { name: 'M', count: 30 },
    { name: 'L', count: 15 },
    { name: 'XL', count: 11 },
    { name: 'XXL', count: 8 },
]);

const brands = ref([
    { name: 'Zara', logo: 'https://static.vecteezy.com/system/resources/previews/024/131/239/non_2x/zara-brand-logo-black-symbol-clothes-design-icon-abstract-illustration-free-vector.jpg' },
    { name: 'Adidas', logo: 'https://www.azadeagroupholding.com/contentfiles/4137Logo.png' },
    { name: 'H&M', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/2560px-H%26M-Logo.svg.png' },
    { name: 'Nike', logo: 'https://nikecompanyblog.wordpress.com/wp-content/uploads/2015/05/nike1.jpg' },
    { name: 'Ticano', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSVX6c-BNDAq7eK58DAo2kwWwfZ2yZDJ02XQ&s' },
    { name: 'Puma', logo: 'https://download.logo.wine/logo/Puma_(brand)/Puma_(brand)-Logo.wine.png' },
    { name: 'Burberry', logo: 'https://i.ebayimg.com/images/g/NBkAAOSwG8Zmy-VE/s-l1200.jpg' },
    { name: 'Gucci', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Gucci_logo.svg/1200px-Gucci_logo.svg.png' },
    { name: 'Versace', logo: 'https://brandeps.com/logo-download/V/Versace-logo-01.png' },
]);

const topBank = ref([
  {
    title: 'ABA Bank',
    image: 'src/assets/images/aba.jpg',
  },
  {
    title: 'ACLEDA Bank',
    image: 'src/assets/images/ac.jpg',
  },
  {
    title: 'Bakong',
    image: 'src/assets/images/bakong.png',
  },
]);

const productsPerPage = ref(9);
const currentPage = ref(1);
const sortOrder = ref(null);
const sortOptions = ref([
    { name: 'Default sorting', value: null },
    { name: 'Sort by popularity', value: 'popularity' },
    { name: 'Sort by average rating', value: 'rating' },
    { name: 'Sort by latest', value: 'latest' },
    { name: 'Sort by price: low to high', value: 'price-asc' },
    { name: 'Sort by price: high to low', value: 'price-desc' }
]);

const viewMode = ref<'grid' | 'list'>('grid');

const paginatorFirst = computed(() => (currentPage.value - 1) * productsPerPage.value);

const filteredProducts = computed(() => {
    let filtered = products.value;

    filtered = filtered.filter(p => p.onShop);

    filtered = filtered.filter(p => {
        const price = parseFloat(p.price.replace('$', '').replace(',', ''));
        return price >= minPrice.value && price <= maxPrice.value;
    });

    if (selectedColors.value.length > 0) {
        filtered = filtered.filter(product => 
            product.colors?.some(color => selectedColors.value.includes(color))
        );
    }

    if (selectedSizes.value.length > 0) {
        filtered = filtered.filter(product => 
            product.sizes?.some(size => selectedSizes.value.includes(size))
        );
    }

    if (selectedBrands.value.length > 0) {
        filtered = filtered.filter(product => 
            product.brand && selectedBrands.value.includes(product.brand)
        );
    }

    if (sortOrder.value) {
        filtered = [...filtered].sort((a, b) => {
            if (sortOrder.value === 'price-asc') {
                return parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''));
            } else if (sortOrder.value === 'price-desc') {
                return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
            } else if (sortOrder.value === 'rating') {
                return b.rating - a.rating;
            } else if (sortOrder.value === 'popularity' || sortOrder.value === 'latest') {
                return 0;
            }
            return 0;
        });
    }
    return filtered;
});

const paginatedProducts = computed(() => {
    const start = (currentPage.value - 1) * productsPerPage.value;
    const end = start + productsPerPage.value;
    return filteredProducts.value.slice(start, end);
});

watch([selectedColors, selectedSizes, selectedBrands, minPrice, maxPrice, sortOrder, productsPerPage, currentPage], async () => {
    loading.value = true;
    await new Promise(resolve => setTimeout(resolve, 500));
    loading.value = false;
});

onMounted(() => {
    products.value.forEach(product => {
        if (!product.currentImage) {
            product.currentImage = product.image;
        }
    });
});

const showProductDetail = (product: Product) => {
    const productSlug = product.title.toLowerCase().replace(/\s/g, '-');
    router.push({
        name: 'ProductDetail',
        params: {
            id: productSlug,
            colors: product.colors || [],
            sizes: product.sizes || [],
            brand: product.brand || 'N/A'
        }
    });
};

const brandSearchQuery = ref('');

const displayedBrands = computed(() => {
    if (!brandSearchQuery.value) {
        return brands.value.slice(0, 6);
    } else {
        return brands.value.filter(brand =>
            brand.name.toLowerCase().includes(brandSearchQuery.value.toLowerCase())
        );
    }
});

const applyPriceFilter = () => {};
const toggleBrandFilter = (brandName: string) => {
    const index = selectedBrands.value.indexOf(brandName);
    if (index === -1) {
        selectedBrands.value.push(brandName);
    } else {
        selectedBrands.value.splice(index, 1);
    }
};
</script>

<style scoped>
.product-card {
    border-radius: 0.5rem;
    overflow: hidden;
    position: relative;
}
.product-card:hover {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
.product-image-wrapper {
    position: relative;
    height: 16rem;
    overflow: hidden;
}
.product-card img {
    transition: transform 0.3s ease-in-out;
}
.product-card:hover img {
    transform: scale(1.1);
}
.compare-icon {
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
}
.product-card:hover .compare-icon {
    opacity: 1;
}
.add-to-cart-button {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease-in-out;
}
.product-card:hover .add-to-cart-button {
    opacity: 1;
    transform: translateY(0);
}
.product-description {
    opacity: 0;
    max-height: 0;
    overflow: hidden;
    transition: all 0.3s ease-in-out;
}
.product-card:hover .product-description {
    opacity: 1;
    max-height: 100px;
}
.product-actions {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease-in-out;
}
.product-card:hover .product-actions {
    opacity: 1;
    transform: translateY(0);
}
</style>