<template>
    <footer class="bg-gradient-to-br from-blue-900 to-indigo-900 text-[#2d5fa4] pt-10 pb-6">
        <div class="container mx-auto px-4">
            <!-- Top Section -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <!-- About & App Buttons -->
                <div class="text-white">
                <div class="flex items-center mb-2">
                    <!-- <div class="w-7 h-7 rounded-full bg-blue-200 mr-2"></div> -->
                    <img src="../assets/images/bannerpage.jpg" class="h-10 w-10 sm:h-12 sm:w-12 mr-2" alt="Logo" />
                    <span class="text-xl font-semibold">LAYCHHUN</span>
                </div>
                <p class="text-xs text-white mb-3">
                    At LAYCHHUN, we create unforgettable journeys to the world’s most breathtaking places. Our mission is to provide exceptional travel experiences, combining adventure, culture, and comfort.
                </p>
                <div class="flex gap-2 mb-2">
                    <a href="#" class="inline-block"><img src="https://upload.wikimedia.org/wikipedia/commons/6/67/App_Store_%28iOS%29.svg" alt="App Store" class="h-8" /></a>
                    <a href="#" class="inline-block"><img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" class="h-8" /></a>
                </div>
                </div>
                <!-- Explore -->
                <div class="text-white">
                <h3 class="text-base font-semibold mb-2">EXPLORE</h3>
                <ul class="space-y-1 text-xs">
                    <li><a href="#" class="hover:underline">Home</a></li>
                    <li><a href="#" class="hover:underline">Packages</a></li>
                    <li><a href="#" class="hover:underline">Shop</a></li>
                    <li><a href="#" class="hover:underline">News</a></li>
                    <li><a href="#" class="hover:underline">Pages</a></li>
                </ul>
                </div>
                <!-- Know More / Support -->
                <div class="text-white">
                <h3 class="text-base font-semibold mb-2">KNOW MORE</h3>
                <ul class="space-y-1 text-xs">
                    <li><a href="#" class="hover:underline">Tour Packages</a></li>
                    <li><a href="#" class="hover:underline">Contact Us</a></li>
                    <li><a href="#" class="hover:underline">FAQs</a></li>
                    <li><a href="#" class="hover:underline">Booking Policy</a></li>
                    <li><a href="#" class="hover:underline">Terms & Conditions</a></li>
                </ul>
                </div>
                <!-- Contact -->
                <div class="text-white">
                <h3 class="text-base font-semibold mb-2">CONTACT</h3>
                <ul class="space-y-1 text-xs">
                    <li>Phnom Penh, Cambodia</li>
                    <li>+855 12 345 678</li>
                    <li>support@travelntour.com</li>
                </ul>
                </div>
            </div>
            <!-- Divider -->
            <div class="border-t border-blue-200 my-4"></div>
            <!-- Bottom Section: Newsletter & Social -->
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-white">
                <div class="flex flex-col md:flex-row md:items-center gap-2">
                    <span class="text-xs font-semibold">NEWSLETTER :</span>
                        <input type="email" placeholder="Enter your email to get travel deals & tips" class="rounded border border-blue-200 px-2 py-1 text-xs focus:outline-none" />
                    <button class="bg-[#2d5fa4] text-white text-xs px-4 py-1 rounded">SUBSCRIBE</button>
                </div>
                <div class="flex items-center gap-2 mt-2 md:mt-0">
                <span class="text-xs text-white">FOLLOW US :</span>
                <a href="#" class="text-[#ffffff] hover:text-blue-700"><i class="pi pi-facebook"></i></a>
                <a href="#" class="text-[#ffffff] hover:text-blue-700"><i class="pi pi-linkedin"></i></a>
                <a href="#" class="text-[#ffffff] hover:text-blue-700"><i class="pi pi-twitter"></i></a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
// No script needed for static footer
</script>

<style scoped>
input[type="email"]::placeholder {
  color: #2d5fa4;
  opacity: 0.7;
}
</style>
  