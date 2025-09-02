<template>
	<header class="w-full sticky top-0 z-50">
		<!-- Top Bar -->
		<div class="bg-gray-900 text-white py-2 px-4 text-sm">
			<div class="max-w-7xl mx-auto flex justify-between items-center">
				<div class="flex items-center space-x-4">
					<a href="#" class="flex items-center space-x-1 hover:underline">
						<i class="pi pi-facebook"></i>
						<span class="hidden md:block">Facebook</span>
					</a>
					<a href="#" class="flex items-center space-x-1 hover:underline">
						<i class="pi pi-telegram"></i>
						<span class="hidden md:block">Telegram</span>
					</a>
					<a href="#" class="flex items-center space-x-1 hover:underline">
						<i class="pi pi-phone"></i>
						<span class="hidden md:block">Call Us: +855 12 345 678</span>
					</a>
				</div>
				<div class="flex items-center space-x-4">
					<a href="#" class="flex items-center space-x-1 hover:underline">
						<i class="pi pi-map-marker"></i>
						<span>ស្រុក ក្រឡាញ ខេត្ត សៀមរាប</span>
					</a>
				</div>
			</div>
		</div>

		<!-- 🔹 Main Navbar -->
		<nav class="bg-white shadow">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="flex justify-between items-center h-16">
					<!-- Mobile menu button -->
					<div class="flex md:hidden items-center">
						<button @click="isOpen = !isOpen" class="text-gray-500 hover:text-gray-600 focus:outline-none">
							<i class="pi pi-bars text-xl"></i>
						</button>
					</div>
		
					<!-- Logo -->
					<router-link to="/" class="flex items-center space-x-2">
						<img src="../assets/images/bannerpage.jpg" class="h-10 w-10 sm:h-12 sm:w-12" alt="Logo" />
						<span class="text-lg sm:text-xl font-bold text-gray-800">LAY CHHUN.</span>
					</router-link>

					<!-- Search - Desktop -->
					<div class="hidden md:flex flex-1 items-center border border-gray-300 rounded-full overflow-hidden mx-4 lg:mx-6">
						<input
							type="text"
							placeholder="Search for products"
							class="flex-1 px-4 py-2 outline-none"
						/>
						<select class="px-4 py-2 border-l border-gray-300 bg-white outline-none">
							<option>SELECT CATEGORY</option>
							<option>Category 1</option>
							<option>Category 2</option>
						</select>
						<button class="px-4 py-2 bg-white text-gray-600 hover:text-indigo-600 transition">
							<i class="pi pi-search"></i>
						</button>
					</div>
		
					<!-- Right side -->
					<div class="flex items-center space-x-4 sm:space-x-6">
						<!-- Login/Register -->
						<div class="hidden lg:flex items-center space-x-2">
							<router-link to="/login" class="text-gray-700 hover:text-indigo-600 transition text-sm font-semibold whitespace-nowrap">LOGIN</router-link>
							<span class="text-gray-400">/</span>
							<router-link to="/register" class="text-gray-700 hover:text-indigo-600 transition text-sm font-semibold whitespace-nowrap">REGISTER</router-link>
						</div>
		
						<!-- heart -->
						<router-link to="/favorites" class="relative hidden sm:flex items-center space-x-1 py-2">
							<i class="pi pi-heart text-gray-700 hover:text-indigo-600 transition" style="font-size: 1.2rem;"></i>
							<span class="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">{{ cartAndFavoriteStore.favoriteItems.length }}</span>
						</router-link>
						<!-- Cart -->
						<div class="relative group">
							<router-link to="/cart" class="relative flex items-center space-x-1 py-2">
								<i class="pi pi-shopping-bag text-gray-700 hover:text-indigo-600 transition" style="font-size: 1.2rem;"></i>
								<span class="text-gray-700 font-semibold">${{ cartAndFavoriteStore.cartItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '').replace(',', '')) * (item.quantity || 1)), 0).toFixed(2) }}</span>
								<span class="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">{{ cartAndFavoriteStore.cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0) }}</span>
							</router-link>

							<!-- Cart Dropdown -->
							<!-- <div v-if="cartAndFavoriteStore.cartItems.length > 0" class="absolute right-0 mt-0 w-80 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
								<div class="px-4 py-2 text-sm font-semibold border-b border-gray-200">Your Cart ({{ cartAndFavoriteStore.cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0) }} items)</div>
								<div class="max-h-60 overflow-y-auto">
									<div v-for="item in cartAndFavoriteStore.cartItems" :key="item.title + item.currentImage + (item.selectedSize || '') + (item.selectedColor || '')" class="flex items-center px-4 py-3 border-b border-gray-100 last:border-b-0">
										<img :src="item.currentImage || item.image" :alt="item.title" class="w-16 h-16 object-cover rounded-md mr-3"/>
										<div class="flex-1">
											<div class="text-sm font-medium text-gray-800">{{ item.title }}</div>
											<div class="text-xs text-gray-500">{{ item.price }} x {{ item.quantity || 1 }}</div>
											<div v-if="item.selectedSize" class="text-xs text-gray-500">Size: {{ item.selectedSize }}</div>
                                            <div v-if="item.selectedColor" class="text-xs text-gray-500">Color: {{ item.selectedColor }}</div>
										</div>
										<button @click="cartAndFavoriteStore.removeFromCart(item)" class="text-red-500 hover:text-red-700 text-sm">Remove</button>
									</div>
								</div>
								<div class="flex justify-between items-center px-4 py-3 border-t border-gray-200">
									<span class="text-base font-bold">Subtotal:</span>
									<span class="text-base font-bold text-gray-900">${{ cartAndFavoriteStore.cartItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '').replace(',', '')) * (item.quantity || 1)), 0).toFixed(2) }}</span>
								</div>
								<div class="px-4 pb-2">
									<router-link to="/cart" class="block w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center py-2 rounded-md font-semibold">View Cart</router-link>
								</div>
							</div> -->
						</div>
						
						<!-- Profile -->
						<div class="relative" v-on-click-outside="() => isProfileDropdownOpen = false">
							<button 
								@click="isProfileDropdownOpen = !isProfileDropdownOpen" 
								class="hidden sm:flex items-center space-x-2 hover:text-indigo-600 transition"
							>
								<img
									src="../assets/images/avata.jpg"
									class="h-7 w-7 sm:h-8 sm:w-8 rounded-full border"
									alt="User"
								/>
								<span class="hidden lg:block font-medium">
									Hi! .Chhun  <i class="pi pi-angle-down text-xs"></i>
								</span>
							</button>

							<!-- Dropdown -->
							<div 
								v-if="isProfileDropdownOpen" 
								class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50"
							>
								<a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</a>
								<a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</a>
								<a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">More</a>
							</div>
						</div>
					</div>
				</div>
	
				<!-- Mobile Menu -->
				<transition
					enter-active-class="transition ease-out duration-200 transform"
					enter-from-class="-translate-x-full opacity-0"
					enter-to-class="translate-x-0 opacity-100"
					leave-active-class="transition ease-in duration-150 transform"
					leave-from-class="translate-x-0 opacity-100"
					leave-to-class="-translate-x-full opacity-0"
				>
					<div v-if="isOpen">
						<div class="fixed inset-0 bg-black/60 bg-opacity-50 z-30" @click="isOpen = false"></div>
						<div class="md:hidden bg-white border-t border-gray-200 py-2 fixed inset-y-0 left-0 z-40 overflow-y-auto w-3/4 h-full shadow-lg">
							<div class="p-4">
								<div class="relative flex items-center border border-gray-300 rounded-md overflow-hidden">
									<input
										type="text"
										placeholder="Search for products"
										class="flex-1 px-4 py-2 outline-none"
									/>
									<i class="pi pi-search text-gray-500 px-3"></i>
								</div>
							</div>
							<div class="flex border-b border-gray-200">
								<button :class="{'border-b-2 border-green-500 text-gray-700': activeTab === 'menu', 'text-gray-500': activeTab !== 'menu'}" @click="activeTab = 'menu'" class="flex-1 py-3 text-center font-semibold">MENU</button>
								<button :class="{'border-b-2 border-green-500 text-gray-700': activeTab === 'categories', 'text-gray-500': activeTab !== 'categories'}" @click="activeTab = 'categories'" class="flex-1 py-3 text-center font-semibold">CATEGORIES</button>
							</div>
							<div v-if="activeTab === 'menu'" class="px-2 pt-2 pb-3 space-y-1">
								<router-link to="/" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Home</router-link>
								<a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Demos</a>
								<router-link to="/shop" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Shop</router-link>
								<a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Blog</a>
								<a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Portfolio</a>
								<a href="#" class="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex justify-between items-center">Pages <i class="pi pi-angle-right"></i></a>
								<router-link to="/favorites" class="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex items-center space-x-2">
                                    <i class="pi pi-heart"></i> <span>Wishlist ({{ cartAndFavoriteStore.favoriteItems.length }})</span>
                                </router-link>
                                <router-link to="/cart" class="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex items-center space-x-2">
                                    <i class="pi pi-shopping-bag"></i> <span>Cart (${{ cartAndFavoriteStore.cartItems.reduce((sum, item) => sum + parseFloat(item.price.replace('$', '').replace(',', '')), 0).toFixed(2) }})</span>
                                </router-link>
								<a href="#" class="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex items-center space-x-2"><i class="pi pi-chart-bar"></i> <span>Compare</span></a>
								<router-link to="/login" class="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex items-center space-x-2"><i class="pi pi-user"></i> <span>Login</span></router-link>
								<router-link to="/register" class="px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 flex items-center space-x-2"><i class="pi pi-user"></i> <span>Register</span></router-link>
							</div>
							<div v-else class="px-2 pt-2 pb-3 space-y-1">
								<p class="px-3 py-2 text-gray-500">Categories content will go here.</p>
							</div>
						</div>
					</div>
				</transition>
			</div>
		</nav>

		<!-- 🔹 Desktop Navigation -->
		<nav class="bg-white shadow-sm hidden md:block">
			<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div class="w-full h-[1px] bg-black/5 backdrop-blur-md"></div>

				<div class="flex justify-between h-12">
					<div class="flex">
						<div class="flex items-baseline space-x-4">
							<router-link to="/" class="px-3 py-2 rounded-md font-medium" :class="{'text-green-600': route.path === '/', 'text-gray-700 hover:text-green-800': route.path !== '/'}">HOME</router-link>
							<router-link to="/shop" class="px-3 py-2 rounded-md font-medium" :class="{'text-green-600': route.path.startsWith('/shop'), 'text-gray-700 hover:text-green-800': !route.path.startsWith('/shop')}">SHOP</router-link>
							<a href="#" class="text-gray-700 hover:text-green-800 px-3 py-2 rounded-md font-medium">BLOG</a>
							<a href="#" class="text-gray-700 hover:text-green-800 px-3 py-2 rounded-md font-medium">PAGES</a>
							<a href="#" class="text-gray-700 hover:text-green-800 px-3 py-2 rounded-md font-medium">ELEMENTS</a>
							<a href="#" class="text-gray-700 hover:text-green-800 px-3 py-2 rounded-md font-medium">BUY</a>
						</div>
					</div>
					<div class="flex items-center space-x-4">
						<a href="#" class="text-green-600 hover:text-green-800 px-3 py-2 rounded-md font-medium">SPECIAL OFFER</a>
						<a href="#" class="text-gray-700 hover:text-green-800 px-3 py-2 rounded-md font-medium border-l border-gray-300 pl-4">PURCHASE THEME</a>
					</div>
				</div>
			</div>
		</nav>
	</header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useCartAndFavoriteStore } from '../store/cartAndFavoriteStore';

const isProfileDropdownOpen = ref(false)
const isOpen = ref(false);
const activeTab = ref('menu');
const route = useRoute();
const cartAndFavoriteStore = useCartAndFavoriteStore();
</script>