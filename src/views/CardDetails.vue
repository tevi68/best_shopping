<template>
    <div class="container mx-auto px-4 py-12">
        <!-- Shopping Cart View -->
        <div v-if="!showCheckout">
            <h1 class="text-3xl font-bold mb-8">Shopping Cart</h1>
            <div v-if="cartAndFavoriteStore.cartItems.length > 0">
                <div class="overflow-x-auto">
                    <table class="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
                        <thead>
                            <tr>
                                <th class="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                <th class="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                <th class="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                                <th class="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                <th class="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                            <tr v-for="item in cartAndFavoriteStore.cartItems" :key="item.title">
                                <td class="py-4 px-6 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <img :src="item.currentImage || item.image" :alt="item.title" class="w-16 h-16 object-cover rounded-md mr-4"/>
                                        <div>
                                            <div class="text-sm font-medium text-gray-900">{{ item.title }}</div>
                                            <div class="text-sm text-gray-500">{{ item.category }}</div>
                                            <div v-if="item.selectedSize" class="text-xs text-gray-500">Size: {{ item.selectedSize }}</div>
                                            <div v-if="item.selectedColor" class="text-xs text-gray-500">Color: {{ item.selectedColor }}</div>
                                            <div v-if="item.brand" class="text-xs text-gray-500">Brand: {{ item.brand }}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="py-4 px-6 whitespace-nowrap text-sm text-gray-900">{{ item.price }}</td>
                                <td class="py-4 px-6 whitespace-nowrap">
                                    <div class="flex items-center">
                                        <button @click="decreaseItemQuantity(item)" class="px-2 py-1 border border-gray-200 rounded-md cursor-pointer hover:bg-amber-500"><i class="pi pi-minus"></i></button>
                                        <span class="mx-2 text-sm">{{ item.quantity }}</span> 
                                        <button @click="increaseItemQuantity(item)" class="px-2 py-1 border border-gray-200 rounded-md cursor-pointer hover:bg-amber-500"><i class="pi pi-plus"></i></button>
                                    </div>
                                </td>
                                <td class="py-4 px-6 whitespace-nowrap text-sm text-gray-900">${{ (parseFloat(item.price.replace('$', '').replace(',', '')) * (item.quantity || 1)).toFixed(2) }}</td>
                                <td class="py-4 px-6 whitespace-nowrap text-right text-sm font-medium flex gap-2 justify-end">
                                    <!-- View Button -->
                                    <Button @click="showProductDetail(item)" class="cursor-pointer text-white w-full sm:w-auto">
                                        <i class="pi pi-eye"></i>
                                    </Button>

                                    <!-- Remove Button -->
                                    <Button @click="confirmRemoveItem(item)" class="cursor-pointer !bg-red-600 hover:bg-red-700 text-white w-full sm:w-auto">
                                        <i class="pi pi-trash"></i>
                                    </Button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="mt-8 flex flex-col sm:flex-row justify-end items-stretch sm:items-center">
                    <!-- Subtotal -->
                    <div class="flex justify-between items-center px-4 py-3 border border-gray-200 bg-blue-300 w-full sm:w-auto">
                        <span class="text-base font-bold">Subtotal:</span>
                        <span class="text-base font-bold text-gray-900">
                            ${{ cartAndFavoriteStore.cartItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '').replace(',', '')) * (item.quantity || 1)), 0).toFixed(2) }}
                        </span>
                    </div>

                    <!-- Proceed Button -->
                    <button @click="proceedToCheckout" class="mt-4 cursor-pointer sm:mt-0 sm:ml-4 bg-black hover:bg-red-600 text-white font-bold py-3 px-6 w-full sm:w-auto">
                        Proceed to Checkout
                    </button>
                </div>

            </div>
            <p v-else class="text-gray-600">Your shopping cart is currently empty.</p>
        </div>

        <!-- Checkout Form View -->
        <div v-else class="container mx-auto">
            <nav class="flex items-center space-x-2 mb-6">
                <router-link to="/" class="text-blue-600 hover:text-blue-800 flex items-center">
                    Home
                </router-link>
                <span class="text-gray-400">/</span>
                <span class="text-gray-600">Checkout</span>
            </nav>
            <div class="border border-gray-200"></div>

            <div class="flex items-center mb-8 mt-20 max-w-4xl mx-auto ">
                <i class="pi pi-dollar text-2xl mr-3"></i>
                <h1 class="text-3xl font-bold">Checkout</h1>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <!-- Right Column: Summary (on top in mobile, right in desktop) -->
                <div class="bg-white p-6 rounded-lg shadow-sm h-fit order-1 lg:order-2">
                    <h2 class="text-xl font-semibold mb-6 text-gray-800">សរុបសង្ខេប</h2>
                    
                    <!-- Order Items -->
                    <div class="space-y-4 mb-6">
                        <div v-for="item in cartAndFavoriteStore.cartItems" :key="item.title" class="flex items-center space-x-3 pb-3 border-b border-gray-100">
                            <img :src="item.currentImage || item.image" :alt="item.title" class="w-12 h-12 object-cover rounded-md"/>
                            <div class="flex-1 min-w-0">
                                <div class="text-xl font-medium text-gray-500 truncate">{{ item.title }}</div>
                                <div class="text-xs text-gray-500">Qty: {{ item.quantity || 1 }}</div>
                            </div>
                            <div class="text-xl font-medium text-gray-400">
                                ${{ (parseFloat(item.price.replace('$', '').replace(',', '')) * (item.quantity || 1)).toFixed(2) }}
                            </div>
                        </div>
                        <div class="flex justify-between items-center pt-4">
                            <span class="text-xl text-gray-500">សេវាដឹក:</span>
                            <span class="text-xl font-medium text-gray-400">$1.5</span>
                        </div>
                    </div>

                    <!-- Total -->
                    <div class="border border-gray-200"></div>
                    <div class="pt-4">
                        <div class="flex justify-between items-center mb-6">
                            <span class="text-lg font-medium text-gray-700">សរុប:</span>
                            <span class="text-xl font-medium text-red-600">${{ cartAndFavoriteStore.cartItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '').replace(',', '')) * (item.quantity || 1)), 0).toFixed(2) }}</span>
                        </div>
                    </div>
                </div>

                <!-- Left Column: Forms -->
                <div class="space-y-8 order-2 lg:order-1">
                    <!-- Buyer Information -->
                    <div class="bg-white p-6 rounded-lg shadow-sm">
                        <h2 class="text-xl font-semibold mb-6 text-gray-800">ព័ត៌មានអ្នកទិញ</h2>
                        <div class="space-y-4">
                            <!-- Name -->
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">
                                    ឈ្មោះ: <span class="text-red-500">*</span>
                                </label>
                                <div class="w-full">
                                    <InputGroup class="w-full">
                                        <InputGroupAddon class="bg-gray-100 border-r border-gray-300 px-3 flex items-center">
                                            <i class="pi pi-user text-gray-400"></i>
                                        </InputGroupAddon>
                                        <InputText
                                            v-model="buyerInfo.name"
                                            placeholder="Ex: John Doe"
                                            class="w-full py-2 px-3 border border-gray-300 rounded-r-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            :class="{ 'border-red-500': errors.name }"
                                        />
                                    </InputGroup>
                                </div>
                                <small v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</small>
                            </div>

                            <!-- Phone -->
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">
                                    លេខទូរស័ព្ទ: <span class="text-red-500">*</span>
                                </label>
                                <div class="w-full">
                                    <InputGroup class="w-full">
                                        <InputGroupAddon class="bg-gray-100 border-r border-gray-300 px-3 flex items-center">
                                            <i class="pi pi-phone text-gray-400"></i>
                                        </InputGroupAddon>
                                        <InputText
                                            v-model="buyerInfo.phone"
                                            placeholder="Ex: 0xx xxx xxx"
                                            class="w-full py-2 px-3 border border-gray-300 rounded-r-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            :class="{ 'border-red-500': errors.phone }"
                                        />
                                    </InputGroup>
                                </div>
                                <small v-if="errors.phone" class="text-red-500 text-xs mt-1">{{ errors.phone }}</small>
                            </div>
                        </div>
                    </div>

                    <!-- Delivery Information -->
                    <div class="bg-white p-6 rounded-lg shadow-sm">
                        <h2 class="text-xl font-semibold mb-6 text-gray-800">ព័ត៌មានការដឹកជញ្ជូន</h2>
                        <div class="mb-4 text-sm text-gray-600">
                            ពួកយើងនឹងអោយទៅ <span class="font-semibold text-red-600">J&T</span>
                        </div>
                        <div class="space-y-4">
                            <!-- Address -->
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">
                                    អាសយដ្ឋាន: <span class="text-red-500">*</span>
                                </label>
                                <div class="w-full">
                                    <InputGroup class="w-full">
                                        <InputGroupAddon class="bg-gray-100 border-r border-gray-300 px-3 flex items-center">
                                            <i class="pi pi-map-marker text-gray-400"></i>
                                        </InputGroupAddon>
                                        <InputText
                                            v-model="deliveryInfo.address"
                                            placeholder="Ex: Toul Tompoung"
                                            class="w-full py-2 px-3 border border-gray-300 rounded-r-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            :class="{ 'border-red-500': errors.address }"
                                        />
                                    </InputGroup>
                                </div>
                                <small v-if="errors.address" class="text-red-500 text-xs mt-1">{{ errors.address }}</small>
                            </div>

                            <!-- Province -->
                            <div class="mb-4">
                                <label class="block text-sm font-medium text-gray-700 mb-2">
                                    ខេត្ត: <span class="text-red-500">*</span>
                                </label>
                                <div class="w-full">
                                    <InputGroup class="w-full">
                                        <InputGroupAddon class="bg-gray-100 border-r border-gray-300 px-3 flex items-center">
                                            <i class="pi pi-building text-gray-400"></i>
                                        </InputGroupAddon>
                                        <Dropdown
                                            v-model="deliveryInfo.province"
                                            :options="provinces"
                                            placeholder="ជ្រើសរើសខេត្ត"
                                            class="w-full"
                                            :class="{ 'border-red-500': errors.province }"
                                            panelClass="mt-1"
                                        />
                                    </InputGroup>
                                    <small v-if="errors.province" class="text-red-500 text-xs mt-1">{{ errors.province }}</small>
                                </div>
                            </div>

                            <!-- Note -->
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">សារបន្ថែម:</label>
                                <Textarea
                                    v-model="deliveryInfo.note"
                                    rows="3"
                                    class="w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                                    placeholder="Additional delivery instructions..."
                                />
                            </div>

                            <div class="flex items-center space-x-2">
                                <i class="pi pi-send text-black"></i>
                                <span class="text-sm text-gray-600">ទាក់ទងតាម</span>
                                <i class="pi pi-telegram text-black"></i>
                                <span class="text-sm font-medium text-black">Telegram</span>
                            </div>
                        </div>
                    </div>

                    <!-- Payment Method -->
                    <div class="bg-white p-6 rounded-lg shadow-sm">
                        <h2 class="text-xl font-semibold mb-6 text-gray-800">បង់ប្រាក់តាម</h2>
                        <div class="space-y-3">
                            <div class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
                                <div class="flex items-center space-x-3">
                                    <div class="w-12 h-8 bg-red-500 rounded flex items-center justify-center">
                                        <span class="text-white text-xs font-bold">KHQR</span>
                                    </div>
                                    <div>
                                        <div class="font-medium text-gray-800">ABA KHQR</div>
                                        <div class="text-sm text-gray-500">ស្គែនទូទាត់តាមកម្មវិធីធនាគារសមាជិក KHQR</div>
                                    </div>
                                </div>
                                <RadioButton v-model="paymentMethod" value="aba_khqr" />
                            </div>
                        </div>
                        <div class="mt-4 text-sm text-gray-600">
                            We encourage to use ABA only for transactions.
                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="space-y-3">
                        <Button
                            @click="handlePurchase"
                            :disabled="isProcessing"
                            class="w-full !bg-black hover:!bg-red-600 text-white font-medium py-3 transition-colors flex items-center justify-center"
                        >
                            <i class="pi pi-dollar mr-2 border rounded-full p-1"></i>
                            <span v-if="!isProcessing">កម្ម៉ងទិញ ឡូវនេះ</span>
                            <span v-else>Processing...</span>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useCartAndFavoriteStore } from '../store/cartAndFavoriteStore';
import type { Product } from '../store/FeaturedProductStore';
import { useConfirm } from "primevue/useconfirm";
import { useRouter } from 'vue-router';
// import { BigNumber } from "bignumber.js";
import { useToast } from "primevue/usetoast";


const cartAndFavoriteStore = useCartAndFavoriteStore();
const confirm = useConfirm();
const toast = useToast();
const router = useRouter();

// Reactive data
const showCheckout = ref(false);
const isProcessing = ref(false);
const paymentMethod = ref('aba_khqr');

// Form data
const buyerInfo = reactive({
    name: '',
    phone: ''
});

const deliveryInfo = reactive({
    address: '',
    province: '',
    note: ''
});

// Validation errors
const errors = reactive({
    name: '',
    phone: '',
    address: '',
    province: ''
});

// Province options
const provinces = [
    'បន្ទាយមានជ័យ',
    'បាត់ដំបង',
    'កំពង់ចាម',
    'កំពង់ឆ្នាំង',
    'កំពង់ស្ពឺ',
    'កំពង់ធំ',
    'កំពត',
    'កណ្ដាល',
    'កែប',
    'កោះកុង',
    'ក្រចេះ',
    'មណ្ឌលគិរី',
    'ឧត្តរមានជ័យ',
    'ពោធិ៍សាត់',
    'ភ្នំពេញ',
    'ព្រះសីហនុ',
    'ព្រះវិហារ',
    'ពោធិ៍សាត់',
    'ព្រៃវែង',
    'រតនគិរី',
    'សៀមរាប',
    'ស្ទឹងត្រែង',
    'ស្វាយរៀង',
    'តាកែវ',
    'ត្បូងឃ្មុំ'
];

// Original cart functions
const confirmRemoveItem = (itemToRemove: Product) => {
    confirm.require({
        message: 'Are you sure you want to remove this item from your cart?',
        header: 'Confirmation',
        icon: 'pi pi-exclamation-triangle',
        rejectClass: 'p-button-secondary p-button-outlined',
        rejectLabel: 'Cancel',
        acceptLabel: 'Remove',
        acceptClass: 'p-button-danger',
        accept: () => {
            cartAndFavoriteStore.removeFromCart(itemToRemove);
            toast.add({
                severity: 'success',
                summary: 'Removed',
                detail: 'Item removed from cart successfully.',
                life: 3000,
            });
        },
    });
};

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

const decreaseItemQuantity = (item: Product) => {
    cartAndFavoriteStore.decreaseQuantity(item);
};

const increaseItemQuantity = (item: Product) => {
    cartAndFavoriteStore.increaseQuantity(item);
};

// Checkout functions
const proceedToCheckout = () => {
    if (cartAndFavoriteStore.cartItems.length === 0) {
        toast.add({
            severity: 'warn',
            summary: 'Empty Cart',
            detail: 'Please add items to your cart before checkout.',
            life: 3000
        });
        return;
    }
    showCheckout.value = true;
};

const validateForm = () => {
    Object.keys(errors).forEach(key => {
        errors[key as keyof typeof errors] = '';
    });

    let isValid = true;

    // Validate buyer information
    if (!buyerInfo.name.trim()) {
        errors.name = 'Name is required';
        isValid = false;
    }

    if (!buyerInfo.phone.trim()) {
        errors.phone = 'Phone number is required';
        isValid = false;
    }

    // Validate delivery information
    if (!deliveryInfo.address.trim()) {
        errors.address = 'Address is required';
        isValid = false;
    }

    if (!deliveryInfo.province) {
        errors.province = 'Province is required';
        isValid = false;
    }

    return isValid;
};

const handlePurchase = () => {
    if (!validateForm()) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: 'Please fill in all required fields.',
            life: 3000
        });
        return;
    }

    isProcessing.value = true;

    // Simulate purchase processing
    setTimeout(() => {
        isProcessing.value = false;
        
        toast.add({
            severity: 'success',
            summary: 'Order Placed!',
            detail: 'Your order has been successfully placed. We will contact you via Telegram shortly.',
            life: 5000
        });

        cartAndFavoriteStore.clearCart();
        resetForms();
        showCheckout.value = false;
    }, 2000);
};

const resetForms = () => {
    buyerInfo.name = '';
    buyerInfo.phone = '';
    deliveryInfo.address = '';
    deliveryInfo.province = '';
    deliveryInfo.note = '';
    
    Object.keys(errors).forEach(key => {
        errors[key as keyof typeof errors] = '';
    });
};
</script>

<style scoped>

</style>