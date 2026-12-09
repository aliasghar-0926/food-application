const menuItems = [
    { id: 1, name: "Classic Zinger", price: "Rs. 650", desc: "Experience the ultimate crunch with our signature golden-fried chicken breast, topped with farm-fresh crisp iceberg lettuce, and generously slathered in our secret spicy mayo, all served inside a perfectly toasted sesame seed bun.", img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=800&auto=format&fit=crop" },
    { id: 2, name: "Smokey BBQ", price: "Rs. 890", desc: "A meat lover's dream featuring two juicy, flame-grilled beef patties, heavily smothered in our thick, house-made hickory smoked BBQ sauce, layered with melted cheddar cheese and caramelized onions for a perfect sweet and savory bite.", img: "https://images.pexels.com/photos/3738730/pexels-photo-3738730.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 3, name: "FireBox Special", price: "Rs. 1050", desc: "Our ultimate signature creation loaded with a premium smashed beef patty, a molten core of triple cheddar and gouda cheese, spicy pickled jalapenos, and our exclusive FireBox sauce that brings the perfect balance of heat and flavor.", img: "https://cdn.pixabay.com/photo/2020/10/05/19/55/hamburger-5630646_960_720.jpg" },
    { id: 4, name: "Jalapeno Crunch", price: "Rs. 750", desc: "Brace yourself for a fiery explosion! A zesty, extra spicy fried chicken fillet topped with crispy golden nachos for that extra crunch, dripping with warm liquid cheese sauce and fresh jalapeno slices to kick your taste buds into overdrive.", img: "https://images.pexels.com/photos/1199957/pexels-photo-1199957.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 5, name: "Double Smash", price: "Rs. 950", desc: "Simplicity at its finest. Two premium 100% beef patties smashed thin on a hot griddle for that perfect crispy, caramelized crust, topped with double slices of American cheese, pickles, and our classic smash sauce.", img: "https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 6, name: "Crispy Filet", price: "Rs. 550", desc: "A classic done right. Enjoy a tender, succulent 100% white meat chicken filet, breaded and fried to a perfect golden crisp, paired with creamy mayonnaise and fresh crunchy lettuce in a soft, warm brioche bun.", img: "https://images.pexels.com/photos/327158/pexels-photo-327158.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 7, name: "Spicy Lava", price: "Rs. 790", desc: "Not for the faint-hearted! This spicy masterpiece features a premium patty drenched in our scorching ghost pepper lava sauce, balanced perfectly with gooey melted cheddar cheese, fresh tomatoes, and crisp onions.", img: "https://images.pexels.com/photos/2702674/pexels-photo-2702674.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 8, name: "Mushroom Swiss", price: "Rs. 850", desc: "A gourmet experience in every bite. Featuring a thick, juicy beef patty generously topped with earthy, butter-sauteed premium mushrooms, draped in creamy, melted Swiss cheese, and finished with a touch of garlic aioli.", img: "https://images.pexels.com/photos/3616956/pexels-photo-3616956.jpeg?auto=compress&cs=tinysrgb&w=800" },
    { id: 9, name: "Solo Craving", price: "Rs. 899", desc: "1 Zinger Burger + 1 Regular Fries + 1 Regular Drink.", img: "./Deal_images/Solo Craving.jpg" },
    { id: 10, name: "Crispy Box", price: "Rs. 1050", desc: "3 Pcs Fried Chicken + Large Fries + Garlic Dip + Drink.", img: "./Deal_images/Crisp box.jpg" },
    { id: 11, name: "Duo Box", price: "Rs. 1450", desc: "2 Classic Burgers + 1 Large Box of Fries + 2 Drinks.", img: "./Deal_images/Duo box.jpg " },
    { id: 12, name: "Snack Attack", price: "Rs. 750", desc: "5 Spicy Chicken Strips + Masala Fries + Drink.", img: "./Deal_images/Snack Attack.jpg " },
    { id: 13, name: "Jumbo Feast", price: "Rs. 1299", desc: "Double Patty Beef Burger + Loaded Cheese Fries + 2 Drinks.", img: "./Deal_images/Jumbo Feast.jpg " },
    { id: 14, name: "Wings Box", price: "Rs. 890", desc: "8 Pcs Hot Wings + Mayo Fries + Special Dip.", img: "./Deal_images/Wings Box.jpg " },
    { id: 15, name: "Family Bonanza", price: "Rs. 2499", desc: "4 Burgers + 4 Pcs Chicken + Family Fries + 1.5L Drink.", img: "./Deal_images/Family Bonanaza.jpg " },
    { id: 16, name: "Mini Saver", price: "Rs. 599", desc: "1 Slider Burger + Small Fries + Regular Drink.", img: "./Deal_images/Mini Saver.jpg " }
];

const menuData = [
    { id: 1, name: "Solo Craving", price: "Rs. 899", desc: "1 Zinger Burger + 1 Regular Fries + 1 Regular Drink.", img: "./Deal_images/Solo Craving.jpg"  },
    { id: 2, name: "Crispy Box", price: "Rs. 1050", desc: "3 Pcs Fried Chicken + Large Fries + Garlic Dip + Drink.", img: "./Deal_images/Crisp box.jpg" },
    { id: 3, name: "Duo Box", price: "Rs. 1450", desc: "2 Classic Burgers + 1 Large Box of Fries + 2 Drinks.", img: "./Deal_images/Duo box.jpg" },
    { id: 4, name: "Snack Attack", price: "Rs. 750", desc: "5 Spicy Chicken Strips + Masala Fries + Drink.", img: "./Deal_images/Snack Attack.jpg" },
    { id: 5, name: "Jumbo Feast", price: "Rs. 1299", desc: "Double Patty Beef Burger + Loaded Cheese Fries + 2 Drinks.", img: "./Deal_images/Jumbo Feast.jpg" },
    { id: 6, name: "Wings Box", price: "Rs. 890", desc: "8 Pcs Hot Wings + Mayo Fries + Special Dip.", img: "./Deal_images/Wings Box.jpg" },
    { id: 7, name: "Family Bonanza", price: "Rs. 2499", desc: "4 Burgers + 4 Pcs Chicken + Family Fries + 1.5L Drink.", img: "./Deal_images/Family Bonanaza.jpg" },
    { id: 8, name: "Mini Saver", price: "Rs. 599", desc: "1 Slider Burger + Small Fries + Regular Drink.", img: "./Deal_images/Mini Saver.jpg" },
    { id: 9, name: "Strips & Dips", desc: "6 Crispy Chicken Strips + 2 Signature Dips + Regular Fries + Drink.", price: "Rs. 850", img: "./Deal_images/Strips and Dips.jpg" },
    { id: 10, name: "Midnight Cravings", desc: "1 Classic Zinger + 3 Fried Chicken Pcs + Loaded Cheese Fries + Drink.", price: "Rs. 1150", img: "./Deal_images/Midnight Cravings.jpg" },
    { id: 11, name: "Burger Party", desc: "4 Classic Burgers + Family Box Fries + 1.5L Drink.", price: "Rs. 2299", img: "./Deal_images/Burger Party.jpg" },
    { id: 12, name: "Ultimate Feast", desc: "2 FireBox Special Burgers + 4 Pcs Fried Chicken + Large Fries + 2 Drinks.", price: "Rs. 2850", img: "./Deal_images/Ultimate Feast.jpg" },
    { id: 13, name: "Family Mix Box", desc: "3 Classic Burgers + 6 Pcs Fried Chicken + Family Fries + 3 Dips.", price: "Rs. 2450", img: "./ShareBoxes_Images/Family Mix Box.jpg" },
    { id: 14, name: "Wings Bucket", desc: "12 Pcs Hot Wings + Large Mayo Fries + 2 Signature Dips.", price: "Rs. 1299", img: "./ShareBoxes_Images/Wings Bucket.jpg" },
    { id: 15, name: "Slider Party Box", desc: "6 Slider Burgers + 6 Chicken Strips + Large Fries.", price: "Rs. 1850", img: "./ShareBoxes_Images/Slider Party Box.jpg" },
    { id: 16, name: "Ultimate Snack Box", desc: "8 Strips + 8 Wings + Loaded Jalapeno Fries + 4 Dips.", price: "Rs. 2100", img: "./ShareBoxes_Images/Ultimate Snack Box.jpg" },
    { id: 17, name: "Classic Fries", desc: "Golden, crispy, and perfectly salted french fries.", price: "Rs. 350", img: "./Deal_images/Classic Fries.jpg" },
    { id: 18, name: "Loaded Jalapeno Fries", desc: "Crispy fries topped with melted cheese, jalapenos, and special sauce.", price: "Rs. 650", img: "./Deal_images/Loaded Fries.jpg" },
    { id: 19, name: "Spicy Hot Wings", desc: "6 Pcs of juicy chicken wings tossed in our signature spicy sauce.", price: "Rs. 550", img: "./Deal_images/Hot Wings.jpg" },
    { id: 20, name: "Crispy Chicken Strips", desc: "4 Pcs of boneless crispy chicken strips served with garlic mayo.", price: "Rs. 600", img: "./Deal_images/Chicken Strips.jpg" },
    { id: 21, name: "Classic Zinger", desc: "Crispy fried chicken breast with fresh lettuce and spicy mayo.", price: "Rs. 450", img: "./Deal_images/Classic Zinger.jpg" },
    { id: 22, name: "Classic Beef", desc: "Juicy beef patty with cheese, tomato, lettuce, and secret sauce.", price: "Rs. 500", img: "./Deal_images/Classic Beef.jpg" },
    { id: 23, name: "Double Smash", desc: "Two smashed beef patties perfectly caramelized with double cheese.", price: "Rs. 950", img: "./Deal_images/Double Smash.jpg" },
    { id: 24, name: "Jalapeno Crunch", desc: "Extra spicy chicken with crunchy nachos, jalapenos, and cheese.", price: "Rs. 750", img: "./Deal_images/Jalapeno Crunch.jpg" },
    { id: 25, name: "FireBox Special", desc: "Our signature burger with triple cheese, beef, and jalapenos.", price: "Rs. 1050", img: "./Deal_images/Firebox Special.jpg" },
    { id: 26, name: "Crispy Filet", desc: "Simple, clean, and crispy boneless chicken filet with garlic mayo.", price: "Rs. 550", img: "./Deal_images/Crispy Filet.jpg" },
    { id: 27, name: "Slider Combo", desc: "Two mini slider burgers with your choice of beef or chicken.", price: "Rs. 400", img: "./Deal_images/Slider Combo.jpg" },
    { id: 28, name: "Smokey BBQ Burger", desc: "Grilled patty loaded with smokey BBQ sauce and caramelized onions.", price: "Rs. 650", img: "./Deal_images/Smokey BBQ.jpg" },
    { id: 29, name: "Coca Cola", desc: "Chilled 500ml Coca Cola to complete your meal.", price: "Rs. 150", img: "./Deal_images/Coca Cola.jpg" },
    { id: 30, name: "Sprite", desc: "Crisp, refreshing, and clean-tasting Sprite.", price: "Rs. 150", img: "./Deal_images/Sprite.jpg" },
    { id: 31, name: "Fanta", desc: "Fruity and bubbly Fanta orange.", price: "Rs. 150", img: "./Deal_images/Fanta.jpg" },
    { id: 32, name: "Mineral Water", desc: "500ml premium bottled mineral water.", price: "Rs. 80", img: "./Deal_images/Mineral Water.jpg" },
    { id: 33, name: "Mint Margarita", desc: "Refreshing mint and lemon blended perfectly with crushed ice.", price: "Rs. 350", img: "./Deal_images/Mint Margarita.jpg" },
    { id: 34, name: "Peach Iced Tea", desc: "Sweet and chilling iced tea with a hint of peach.", price: "Rs. 300", img: "./Deal_images/Peach Iced Tea.jpg" },
    { id: 35, name: "Garlic Mayo", desc: "Rich and creamy mayo infused with roasted garlic.", price: "Rs. 80", img: "./Deal_images/Garlic Mayo.jpg" },
    { id: 36, name: "Spicy Jalapeno Dip", desc: "A perfect kick of spice with finely chopped jalapenos.", price: "Rs. 90", img: "./Deal_images/Jalapeno Dip.jpg" },
    { id: 37, name: "Smokey BBQ Sauce", desc: "Classic sweet, tangy, and smokey barbecue flavor.", price: "Rs. 70", img: "./Deal_images/BBQ Sauce.jpg" },
    { id: 38, name: "Melted Cheese Dip", desc: "Warm, gooey, and rich premium cheddar cheese sauce.", price: "Rs. 120", img: "./Deal_images/Cheese Dip.jpg" },
    { id: 39, name: "Chocolate Lava Cake", price: "Rs. 450", desc: "Warm chocolate cake with a gooey, molten chocolate center.", img: "./Deal_images/Lava Cake.jpg" },
    { id: 40, name: "Caramel Sundae", price: "Rs. 300", desc: "Creamy vanilla soft serve topped with rich caramel syrup.", img: "./Deal_images/Caramel Sundae.jpg" },
    { id: 41, name: "Fudge Brownie", price: "Rs. 400", desc: "Freshly baked warm fudge brownie served with vanilla ice cream.", img: "./Deal_images/Fudge Brownie.jpg" },
    { id: 42, name: "Strawberry Cheesecake", price: "Rs. 550", desc: "Classic New York style cheesecake with sweet strawberry topping.", img: "./Deal_images/Strawberry Cheesecake.jpg" }
];

let cart = JSON.parse(localStorage.getItem('firebox_cart')) || [];
let currentSelectedItem = null;
let currentModalQty = 1;
let currentModalBasePrice = 0;

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('-translate-x-full');
        overlay.classList.toggle('hidden');
    }
}

fetch('sidebar.html')
    .then(response => {
        if (!response.ok) throw new Error('Sidebar file nahi mili!');
        return response.text();
    })
    .then(data => {
        const container = document.getElementById('sidebar-container');
        if (container) container.innerHTML = data;
    })
    .catch(error => console.error('Fetch Error:', error));

document.addEventListener("DOMContentLoaded", () => {
    
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'light') {
        htmlElement.classList.remove('dark');
        if (themeIcon) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    } else {
        htmlElement.classList.add('dark'); 
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    if (themeToggleBtn && themeIcon) {
        themeToggleBtn.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            if (htmlElement.classList.contains('dark')) {
                localStorage.setItem('theme', 'dark');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                localStorage.setItem('theme', 'light');
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });
    }

    const track = document.getElementById('hero-slider-track');
    if (track) {
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        const totalSlides = slides.length;
        let autoPlayInterval;

        function updateDots(index) {
            dots.forEach((dot, i) => {
                if (i === index) {
                    dot.classList.replace('bg-white/50', 'bg-red-600');
                    dot.classList.replace('hover:bg-white', 'bg-red-600');
                    dot.classList.replace('w-2.5', 'w-8');
                } else {
                    dot.classList.replace('bg-red-600', 'bg-white/50');
                    dot.classList.add('hover:bg-white');
                    dot.classList.replace('w-8', 'w-2.5');
                }
            });
        }

        function goToSlide(index) {
            currentSlide = index;
            track.scrollTo({
                left: slides[index].offsetLeft,
                behavior: 'smooth'
            });
            updateDots(index);
        }

        function startAutoPlay() {
            autoPlayInterval = setInterval(() => {
                let nextSlide = (currentSlide + 1) % totalSlides;
                goToSlide(nextSlide);
            }, 5000);
        }

        track.addEventListener('scroll', () => {
            const scrollPosition = track.scrollLeft;
            const slideWidth = slides[0].clientWidth;
            const index = Math.round(scrollPosition / slideWidth);
            if (index !== currentSlide) {
                currentSlide = index;
                updateDots(currentSlide);
            }
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(autoPlayInterval);
                goToSlide(index);
                startAutoPlay();
            });
        });

        updateDots(0);
        startAutoPlay();
    }

    // GLASSMORPHISM: Best Sellers Slider
    const sliderContainer = document.getElementById('slider-container');
    if (sliderContainer) {
        let sliderHTML = '';
        menuItems.forEach(item => {
            if (item.id <= 8) {
                let badgeHTML = '';
                if (item.id === 1) badgeHTML = `<div class="absolute top-3 left-3 bg-firebox text-white text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase shadow-md">BEST SELLER</div>`;
                else if (item.id === 3) badgeHTML = `<div class="absolute top-3 left-3 bg-yellow-500 text-black text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase shadow-md">SIGNATURE</div>`;
                else if (item.id === 7) badgeHTML = `<div class="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase shadow-md">SPICY</div>`;

                sliderHTML += `
                <div class="open-modal-btn flex-shrink-0 w-[260px] snap-start group cursor-pointer rounded-2xl overflow-hidden shadow-xl transition-all duration-300 bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-white/10 hover:-translate-y-2 hover:shadow-2xl hover:border-firebox/50" data-id="${item.id}">
                    <div class="w-full h-48 overflow-hidden relative">
                        <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                        ${badgeHTML}
                    </div>
                    <div class="p-5 bg-transparent">
                        <h3 class="text-lg font-black text-gray-900 dark:text-white uppercase tracking-wide drop-shadow-sm">${item.name}</h3>
                        <p class="text-xs text-gray-700 dark:text-gray-300 mt-1 line-clamp-2 font-medium">${item.desc}</p>
                        <div class="mt-4 flex justify-between items-center">
                            <span class="text-firebox font-black text-xl drop-shadow-sm">${item.price}</span>
                            <button class="w-8 h-8 rounded-full bg-firebox hover:bg-red-700 text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-red-600/40">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
                `;
            }
        });
        sliderContainer.innerHTML = sliderHTML;

        const slideLeft = document.getElementById('slide-left');
        const slideRight = document.getElementById('slide-right');
        if (slideLeft && slideRight) {
            slideLeft.addEventListener('click', () => sliderContainer.scrollBy({ left: -284, behavior: 'smooth' }));
            slideRight.addEventListener('click', () => sliderContainer.scrollBy({ left: 284, behavior: 'smooth' }));
        }
    }

    // GLASSMORPHISM: Top Deals Slider
    const sliderContainerDeals = document.getElementById('slider-container-deals');
    if (sliderContainerDeals) {
        let dealsHTML = '';
        menuItems.forEach(item => {
            if (item.id > 8) {
                let badgeHTML = '';
                if (item.id === 9) badgeHTML = `<div class="absolute top-3 left-3 bg-firebox text-white text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase shadow-md">33% OFF</div>`;
                else if (item.id === 11) badgeHTML = `<div class="absolute top-3 left-3 bg-yellow-500 text-black text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase shadow-md">COUPLE DEAL</div>`;
                else if (item.id === 13) badgeHTML = `<div class="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase shadow-md">HOT SELLER</div>`;

                dealsHTML += `
                <div class="open-modal-btn flex-shrink-0 w-[260px] snap-start group cursor-pointer rounded-2xl overflow-hidden shadow-xl transition-all duration-300 bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-white/10 hover:-translate-y-2 hover:shadow-2xl hover:border-firebox/50" data-id="${item.id}">
                    <div class="w-full h-48 overflow-hidden relative">
                        <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                        ${badgeHTML}
                    </div>
                    <div class="p-5 bg-transparent">
                        <h3 class="text-lg font-black text-gray-900 dark:text-white uppercase tracking-wide drop-shadow-sm">${item.name}</h3>
                        <p class="text-xs text-gray-700 dark:text-gray-300 mt-1 line-clamp-2 font-medium">${item.desc}</p>
                        <div class="mt-4 flex justify-between items-center">
                            <span class="text-firebox font-black text-xl drop-shadow-sm">${item.price}</span>
                            <button class="w-8 h-8 rounded-full bg-firebox hover:bg-red-700 text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-red-600/40">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
                `;
            }
        });
        sliderContainerDeals.innerHTML = dealsHTML;

        const slideLeftDeals = document.getElementById('slide-left-deals');
        const slideRightDeals = document.getElementById('slide-right-deals');
        if (slideLeftDeals && slideRightDeals) {
            slideLeftDeals.addEventListener('click', () => sliderContainerDeals.scrollBy({ left: -284, behavior: 'smooth' }));
            slideRightDeals.addEventListener('click', () => sliderContainerDeals.scrollBy({ left: 284, behavior: 'smooth' }));
        }
    }

    // GLASSMORPHISM: Full Menu Items
    const mainContainer = document.getElementById("main-menu-container");
    if (mainContainer) {
        const menuCategories = [
            { sectionId: "menu-deals", heading1: "Top", heading2: "Deals", desc: "Eat more, spend less! Best combo offers.", minId: 1, maxId: 12 },
            { sectionId: "menu-share-boxes", heading1: "Share", heading2: "Boxes", desc: "Perfect for sharing with friends and family!", minId: 13, maxId: 16 },
            { sectionId: "menu-snacks", heading1: "Tasty", heading2: "Snacks", desc: "Perfect sides to complete your meal!", minId: 17, maxId: 20 },
            { sectionId: "menu-burgers", heading1: "Signature", heading2: "Burgers", desc: "Handcrafted perfection in every bite!", minId: 21, maxId: 28 },
            { sectionId: "menu-beverages", heading1: "Chilled", heading2: "Beverages", desc: "Quench your thirst with our refreshing drinks!", minId: 29, maxId: 34 },
            { sectionId: "menu-dips", heading1: "Signature", heading2: "Dips", desc: "Extra flavor for your cravings!", minId: 35, maxId: 38 },
            { sectionId: "menu-sweets", heading1: "Sweet", heading2: "Treats", desc: "Satisfy your cravings with our delicious desserts!", minId: 39, maxId: 42 }
        ];

        let fullMenuHTML = "";
        menuCategories.forEach(category => {
            const categoryItems = menuData.filter(item => item.id >= category.minId && item.id <= category.maxId);
            
            if (categoryItems.length > 0) {
                let cardsHTML = "";
                categoryItems.forEach(item => {
                    cardsHTML += `
                    <div class="menu-open-modal h-full group cursor-pointer rounded-2xl overflow-hidden shadow-xl transition-all duration-300 bg-white/40 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-white/10 hover:border-firebox/50 flex flex-row md:flex-col hover:-translate-y-2" data-id="${item.id}">
                        <div class="w-2/5 md:w-full min-h-[150px] md:h-52 relative overflow-hidden flex-shrink-0 bg-transparent border-r md:border-r-0 md:border-b border-white/30 dark:border-white/5">
                            <img src="${item.img}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                        </div>
                        <div class="w-3/5 md:w-full p-4 md:p-6 flex flex-col justify-between flex-grow bg-transparent">
                            <div>
                                <h3 class="text-lg md:text-xl font-black text-gray-900 dark:text-white uppercase tracking-wide leading-tight drop-shadow-sm">${item.name}</h3>
                                <p class="text-xs text-gray-700 dark:text-gray-300 mt-2 line-clamp-2 font-medium">${item.desc}</p>
                            </div>
                            <div class="mt-4 md:mt-5 flex justify-between items-center">
                                <span class="text-red-600 font-black text-lg md:text-xl drop-shadow-sm">${item.price}</span>
                                <button class="w-8 h-8 md:w-9 md:h-9 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-transform shadow-[0_5px_15px_rgba(220,38,38,0.5)] group-hover:scale-110">
                                    <i class="fa-solid fa-plus text-xs md:text-sm"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    `;
                });

                fullMenuHTML += `
                <section id="${category.sectionId}" class="w-full py-12 md:py-16 transition-colors duration-300 bg-transparent scroll-mt-20">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div class="mb-8 md:mb-10 border-b border-gray-300 dark:border-white/10 pb-4">
                            <h2 class="text-3xl md:text-4xl font-black italic uppercase text-gray-900 dark:text-white tracking-widest drop-shadow-sm">
                                ${category.heading1} <span class="text-red-600">${category.heading2}</span>
                            </h2>
                            <p class="text-gray-600 dark:text-gray-300 text-sm mt-2 font-semibold">${category.desc}</p>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                            ${cardsHTML}
                        </div> 
                    </div>
                </section>
                `;
            }
        });
        mainContainer.innerHTML = fullMenuHTML;
    }
});

// Modal Logic (Glassmorphism Add-ons)
document.addEventListener('click', (e) => {
    const cardBtn = e.target.closest('.open-modal-btn') || e.target.closest('.menu-open-modal');
    
    if (cardBtn) {
        const modal = document.getElementById('product-modal');
        if (!modal) return;
        
        const itemId = parseInt(cardBtn.getAttribute('data-id'));
        const isMenuPage = cardBtn.classList.contains('menu-open-modal');
        
        const item = isMenuPage ? menuData.find(p => p.id === itemId) : menuItems.find(p => p.id === itemId);

        if (item) {
            const modalImg = document.getElementById('modal-img');
            const modalTitle = document.getElementById('modal-title');
            const modalPrice = document.getElementById('modal-price');
            const modalDesc = document.getElementById('modal-desc');
            const modalBtnPrice = document.getElementById('modal-btn-price');
            const modalBaseHeading = document.getElementById('modal-base-heading');
            const modalBaseItem = document.getElementById('modal-base-item');
            const modalAddonsContainer = document.getElementById('modal-addons-container'); 
            const addonsSection = document.getElementById('modal-addons-section');
            const drinksSection = document.getElementById('modal-drinks-section');

            if (modalImg) modalImg.src = item.img;
            if (modalTitle) modalTitle.innerHTML = item.name;
            if (modalPrice) modalPrice.innerText = item.price;
            if (modalDesc) modalDesc.innerText = item.desc;
            if (modalBtnPrice) modalBtnPrice.innerText = item.price;

            let isBurger = false, isDeal = false, isSnack = false, isSweet = false;

            if (isMenuPage) {
                if (itemId >= 21 && itemId <= 28) isBurger = true;
                else if (itemId >= 1 && itemId <= 16) isDeal = true;
                else if (itemId >= 17 && itemId <= 20) isSnack = true;
                else if (itemId >= 39 && itemId <= 42) isSweet = true;
            } else {
                if (itemId <= 8) isBurger = true;
                else isDeal = true;
            }

            if (isDeal) {
                if (modalBaseHeading) modalBaseHeading.innerText = "INCLUDED IN DEAL";
                if (modalBaseItem) modalBaseItem.innerText = item.desc; 
            } else {
                if (modalBaseHeading) modalBaseHeading.innerText = "SELECTED ITEM";
                if (modalBaseItem) modalBaseItem.innerText = "1x " + item.name; 
            }

            let addonsHTML = '';
            if (addonsSection) addonsSection.style.display = 'block';
            if (drinksSection) drinksSection.style.display = 'block';

            const glassLabelClass = "flex justify-between items-center cursor-pointer group bg-white/40 dark:bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/40 dark:border-white/10 hover:border-red-500 transition-all shadow-sm";

            if (isBurger) {
                addonsHTML = `
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="80"> 
                            Extra Cheese Slice
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 80</span>
                    </label>
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="50"> 
                            Jalapenos
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 50</span>
                    </label>
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="250"> 
                            Extra Patty
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 250</span>
                    </label>
                `;
            } else if (isDeal) {
                addonsHTML = `
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="50"> 
                            Upsize Drink
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 50</span>
                    </label>
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="60"> 
                            Extra Dip / Sauce
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 60</span>
                    </label>
                `;
            } else if (isSnack) {
                if (drinksSection) drinksSection.style.display = 'none';
                addonsHTML = `
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="100"> 
                            Melted Cheese Topping
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 100</span>
                    </label>
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="50"> 
                            Extra Garlic Mayo
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 50</span>
                    </label>
                `;
            } else if (isSweet) {
                if (drinksSection) drinksSection.style.display = 'none';
                addonsHTML = `
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="50"> 
                            Extra Chocolate Syrup
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 50</span>
                    </label>
                    <label class="${glassLabelClass}">
                        <div class="flex items-center text-gray-800 dark:text-gray-200 text-sm font-bold">
                            <input type="checkbox" class="addon-checkbox mr-3 w-4 h-4 rounded border-gray-400 dark:border-gray-600 text-red-600 focus:ring-red-600" data-price="120"> 
                            Vanilla Ice Cream Scoop
                        </div>
                        <span class="text-gray-900 dark:text-white text-sm font-black">+ Rs. 120</span>
                    </label>
                `;
            } else {
                if (addonsSection) addonsSection.style.display = 'none';
                if (drinksSection) drinksSection.style.display = 'none';
            }

            if (modalAddonsContainer) {
                modalAddonsContainer.innerHTML = addonsHTML;
            }

            const noDrinkRadio = document.querySelector('input[name="drink_choice"][value="no-drink"]') || document.querySelectorAll('input[name="drink_choice"]')[3];
            if(noDrinkRadio) noDrinkRadio.checked = true;

            currentSelectedItem = item;
            currentModalQty = 1;
            // FIX: Ab yeh sirf Product Modal ke text ko dhoondega
            const qtyText = document.querySelector('#product-modal #qty-text'); 
            if(qtyText) qtyText.innerText = currentModalQty;
            currentModalBasePrice = parseInt(item.price.replace(/\D/g, ''));
            updateModalTotalPrice();

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden'; 
        }
    }

    const closeBtn = e.target.closest('#close-modal-btn'); // Yahan se ghalat code hata diya hai
    const modalElement = document.getElementById('product-modal');
    
    // Sirf 'X' button ya bahir background pe click karne se band hoga
    if (closeBtn || (modalElement && e.target === modalElement)) {
        if(modalElement) {
            modalElement.classList.add('hidden');
            modalElement.classList.remove('flex');
            document.body.style.overflow = 'auto'; 
        }
    }
});

fetch('order.html')
    .then(response => {
        if (!response.ok) throw new Error('Order file nahi mili!');
        return response.text();
    })
    .then(data => {
        const orderContainer = document.getElementById('order-modal-container');
        if (orderContainer) {
            orderContainer.innerHTML = data;
        }
    })
    .catch(error => console.error('Fetch Error:', error));

function openOrderModal() {
    const modal = document.getElementById('order-modal-overlay');
    const modalContent = document.getElementById('order-modal-content');
    
    if (modal && modalContent) {
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95');
            modalContent.classList.add('scale-100');
        }, 10);
        document.body.style.overflow = 'hidden';
    }
}

function closeOrderModal() {
    const modal = document.getElementById('order-modal-overlay');
    const modalContent = document.getElementById('order-modal-content');
    
    if (modal && modalContent) {
        modal.classList.add('opacity-0');
        modalContent.classList.remove('scale-100');
        modalContent.classList.add('scale-95');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

function setOrderType(type) {
    const btnPickup = document.getElementById('btn-pickup');
    const btnDelivery = document.getElementById('btn-delivery');
    const viewPickup = document.getElementById('pickup-view');
    const viewDelivery = document.getElementById('delivery-view');

    const activeBtnClass = "flex-1 py-2.5 text-sm font-bold rounded-lg bg-white dark:bg-gray-800 text-red-600 shadow-sm transition-all";
    const inactiveBtnClass = "flex-1 py-2.5 text-sm font-bold rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-all";

    if (type === 'pickup') {
        btnPickup.className = activeBtnClass;
        btnDelivery.className = inactiveBtnClass;
        viewPickup.classList.remove('hidden');
        viewPickup.classList.add('flex');
        viewDelivery.classList.add('hidden');
        viewDelivery.classList.remove('flex');
    } else {
        btnDelivery.className = activeBtnClass;
        btnPickup.className = inactiveBtnClass;
        viewDelivery.classList.remove('hidden');
        viewDelivery.classList.add('flex');
        viewPickup.classList.add('hidden');
        viewPickup.classList.remove('flex');
    }
}

function checkDeliveryStatus() {
    const city = document.getElementById('city-select').value;
    const area = document.getElementById('area-select').value;
    const actionDiv = document.getElementById('delivery-action');
    
    if (city !== "" && area !== "") {
        actionDiv.classList.remove('hidden');
    } else {
        actionDiv.classList.add('hidden');
    }
}

document.addEventListener('click', (e) => {
    const modal = document.getElementById('order-modal-overlay');
    if (e.target === modal) {
        closeOrderModal();
    }
});

function updateCartBadge() {
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartBadge.innerText = totalItems;
        
        if(totalItems > 0) {
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }
    }
}
updateCartBadge();

// ====== PLUS / MINUS BUTTONS LOGIC ======
document.addEventListener('click', (e) => {
    // FIX: Sirf Product modal ke buttons ko target karega
    const btnPlus = e.target.closest('#product-modal #qty-plus');
    const btnMinus = e.target.closest('#product-modal #qty-minus');
    
    // Agar click modal ke buttons par nahi hai toh wapis jao
    if (!btnPlus && !btnMinus) return; 

    const qtyText = document.querySelector('#product-modal #qty-text');
    if (!qtyText) return;
    
    if (btnPlus) {
        currentModalQty++;
        qtyText.innerText = currentModalQty;
        updateModalTotalPrice();
    }
    
    if (btnMinus && currentModalQty > 1) {
        currentModalQty--;
        qtyText.innerText = currentModalQty;
        updateModalTotalPrice();
    }
});

// ====== PRICE CALCULATION LOGIC ======
// ====== PRICE CALCULATION LOGIC ======
function updateModalTotalPrice() {
    let addonsTotal = 0;
    
    // 1. Add-ons (Checkboxes) ki price
    document.querySelectorAll('#product-modal .addon-checkbox:checked').forEach(checkbox => {
        addonsTotal += parseInt(checkbox.getAttribute('data-price') || 0);
    });

    // 2. Drinks (Radio buttons) ki price bhi count karega ab
    const selectedDrink = document.querySelector('#product-modal input[name="drink_choice"]:checked');
    if (selectedDrink) {
        addonsTotal += parseInt(selectedDrink.getAttribute('data-price') || 0);
    }

    const finalItemPrice = currentModalBasePrice + addonsTotal;
    const totalStr = `Rs. ${finalItemPrice * currentModalQty}`;
    
    const modalBtnPriceDisplay = document.querySelector('#product-modal #modal-btn-price');
    const modalMainPriceDisplay = document.querySelector('#product-modal #modal-price');
    
    if(modalBtnPriceDisplay) modalBtnPriceDisplay.innerText = totalStr;
    if(modalMainPriceDisplay) modalMainPriceDisplay.innerText = totalStr;
}

// ====== ADD-ON & DRINK CHANGE LOGIC ======
document.addEventListener('change', (e) => {
    // Jab modal ka checkbox ya DRINK change ho, tab bhi price update karo
    if (e.target.closest('#product-modal') && (e.target.classList.contains('addon-checkbox') || e.target.name === 'drink_choice')) {
        updateModalTotalPrice();
    }
});

// ====== ADD TO CART LOGIC ======
document.addEventListener('click', (e) => {
    const addToCartBtn = e.target.closest('#add-to-cart-btn');
    if (addToCartBtn) {
        if (!currentSelectedItem) return;

        let qty = currentModalQty; 
        let addonsTotal = 0;
        
        // Final Cart mein Checkboxes count
        document.querySelectorAll('#product-modal .addon-checkbox:checked').forEach(checkbox => {
            addonsTotal += parseInt(checkbox.getAttribute('data-price') || 0);
        });
        
        // Final Cart mein Drink count
        const selectedDrink = document.querySelector('#product-modal input[name="drink_choice"]:checked');
        if (selectedDrink) {
            addonsTotal += parseInt(selectedDrink.getAttribute('data-price') || 0);
        }

        const finalPriceForCart = currentModalBasePrice + addonsTotal;
        const existingItemIndex = cart.findIndex(item => item.id === currentSelectedItem.id);

        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += qty;
            cart[existingItemIndex].price = finalPriceForCart; 
        } else {
            cart.push({
                id: currentSelectedItem.id,
                name: currentSelectedItem.name,
                price: finalPriceForCart,
                img: currentSelectedItem.img,
                quantity: qty
            });
        }

        localStorage.setItem('firebox_cart', JSON.stringify(cart));
        updateCartBadge();

        const originalText = addToCartBtn.innerHTML;
        addToCartBtn.innerHTML = `<span class="mx-auto"><i class="fa-solid fa-check mr-2"></i>Added!</span>`;
        addToCartBtn.classList.replace('bg-red-600', 'bg-green-600');
        addToCartBtn.classList.replace('border-red-500/50', 'border-green-500/50');

        setTimeout(() => {
            addToCartBtn.innerHTML = originalText;
            addToCartBtn.classList.replace('bg-green-600', 'bg-red-600');
            addToCartBtn.classList.replace('border-green-500/50', 'border-red-500/50');
            const modalElement = document.getElementById('product-modal');
            if (modalElement) {
                modalElement.classList.add('hidden');
                modalElement.classList.remove('flex');
            }
            document.body.style.overflow = 'auto';
        }, 1000);
    }
});
fetch('cart.html')
    .then(response => {
        if (!response.ok) throw new Error('Cart file nahi mili!');
        return response.text();
    })
    .then(data => {
        const cartContainer = document.getElementById('cart-container');
        if (cartContainer) {
            cartContainer.innerHTML = data;
        }
    })
    .catch(error => console.error('Fetch Error:', error));

function openCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (sidebar && overlay) {
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.classList.remove('opacity-0'), 10);
        sidebar.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
        
        renderCartItems();
    }
}

function closeCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.add('translate-x-full');
        overlay.classList.add('opacity-0');
        setTimeout(() => {
            overlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const totalDisplay = document.getElementById('cart-total-price');
    
    if (!container) return;

    container.innerHTML = '';
    let grandTotal = 0;

    if (cart.length === 0) {
        container.innerHTML = `<div class="flex flex-col items-center justify-center h-full text-gray-500 opacity-70">
            <i class="fa-solid fa-cart-shopping text-4xl mb-3"></i>
            <p class="font-bold">Your cart is empty!</p>
        </div>`;
        totalDisplay.innerText = "Rs. 0";
        return;
    }

    cart.forEach((item, index) => {
        grandTotal += (item.price * item.quantity);

        container.innerHTML += `
            <div class="flex items-center gap-4 bg-white/60 dark:bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/50 dark:border-white/10 shadow-sm transition-all hover:shadow-md">
                <img src="${item.img}" class="w-16 h-16 object-cover rounded-xl shadow-sm">
                
                <div class="flex-1">
                    <h4 class="font-bold text-gray-900 dark:text-white text-sm uppercase tracking-wide">${item.name}</h4>
                    <p class="text-red-600 font-black text-sm drop-shadow-sm">Rs. ${item.price * item.quantity}</p>
                    
                    <div class="flex items-center gap-3 mt-2 bg-black/5 dark:bg-black/30 w-max rounded-full p-1 border border-white/20 dark:border-white/5">
                        <button onclick="changeQty(${index}, -1)" class="w-6 h-6 rounded-full bg-white dark:bg-white/10 hover:bg-red-100 hover:text-red-600 flex items-center justify-center shadow-sm transition-colors text-gray-700 dark:text-gray-300">
                            <i class="fa-solid fa-minus text-[10px]"></i>
                        </button>
                        <span class="text-xs font-bold w-4 text-center text-gray-900 dark:text-white">${item.quantity}</span>
                        <button onclick="changeQty(${index}, 1)" class="w-6 h-6 rounded-full bg-white dark:bg-white/10 hover:bg-red-100 hover:text-red-600 flex items-center justify-center shadow-sm transition-colors text-gray-700 dark:text-gray-300">
                            <i class="fa-solid fa-plus text-[10px]"></i>
                        </button>
                    </div>
                </div>
                
                <button data-index="${index}" class="remove-btn w-8 h-8 flex items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-600 hover:text-white transition-all shadow-sm">
                    <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
            </div>
        `;
    });

    totalDisplay.innerText = `Rs. ${grandTotal}`;
}

function changeQty(index, delta) {
    cart[index].quantity += delta;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    localStorage.setItem('firebox_cart', JSON.stringify(cart));
    renderCartItems();
    updateCartBadge();
}

document.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.remove-btn');
    if (removeBtn) {
        const index = parseInt(removeBtn.getAttribute('data-index'));
        cart.splice(index, 1);
        localStorage.setItem('firebox_cart', JSON.stringify(cart));
        renderCartItems();
        updateCartBadge();
    }
});

function showToast(message, type = 'error') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    const bgColor = type === 'error' ? 'bg-red-600' : 'bg-green-600';
    const icon = type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check';

    toast.className = `${bgColor} text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 transform -translate-y-10 opacity-0 transition-all duration-300 font-bold tracking-wide`;
    toast.innerHTML = `<i class="fa-solid ${icon} text-lg"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('-translate-y-10', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('-translate-y-10', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function handleLogin(e) {
    e.preventDefault(); 
    
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');
    
    if(!emailInput || !passwordInput) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if(!email || !password) {
        showToast("Please fill all fields!", "error");
        return;
    }

    let users = JSON.parse(localStorage.getItem('firebox_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('firebox_currentUser', JSON.stringify({ name: user.name, email: user.email }));
        showToast(`Login Successful! Welcome back, ${user.name.split(' ')[0]}.`, "success");
        
        setTimeout(() => {
            window.location.href = 'index.html'; 
        }, 1500);
    } else {
        showToast("Invalid Email or Password!", "error");
    }
}

function handleSignup(e) {
    e.preventDefault(); 
    
    const nameInput = document.getElementById('signup-name');
    const emailInput = document.getElementById('signup-email');
    const passwordInput = document.getElementById('signup-password');
    const termsCheckbox = document.getElementById('signup-terms');

    if(!nameInput || !emailInput || !passwordInput) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if(!name || !email || !password) {
        showToast("Please fill all fields!", "error");
        return;
    }

    if(termsCheckbox && !termsCheckbox.checked) {
        showToast("Please agree to the Terms & Conditions!", "error");
        return;
    }

    let users = JSON.parse(localStorage.getItem('firebox_users')) || [];
    
    const userExists = users.find(u => u.email === email);
    if(userExists) {
        showToast("Email already registered! Go to Login.", "error");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('firebox_users', JSON.stringify(users));
    
    showToast("Account Created Successfully!", "success");
    
    setTimeout(() => {
        window.location.href = 'login.html'; 
    }, 1500);
}

function togglePassword(inputId, button) {
    const passwordInput = document.getElementById(inputId);
    const icon = button.querySelector('i'); 

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text'; 
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye'); 
    } else {
        passwordInput.type = 'password'; 
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash'); 
    }
}
// ==========================================
// 13. CHECKOUT PAGE LOGIC
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    
    // Check if we are on checkout page
    const checkoutContainer = document.getElementById('checkout-items-container');
    if (checkoutContainer) {
        
        function renderCheckout() {
            let currentCart = JSON.parse(localStorage.getItem('firebox_cart')) || [];
            let subtotal = 0;
            let deliveryFee = 150; // Default delivery fee

            // Check Delivery Method (Delivery / Takeaway)
            const deliveryMethod = document.querySelector('input[name="delivery_method"]:checked').value;
            const addressContainer = document.getElementById('address-container');
            const addressInput = document.getElementById('checkout-address');
            
            if (deliveryMethod === 'takeaway') {
                deliveryFee = 0;
                addressContainer.style.opacity = '0';
                setTimeout(() => addressContainer.style.display = 'none', 300);
                addressInput.removeAttribute('required'); // Takeaway mein address nahi chahiye
            } else {
                deliveryFee = 150;
                addressContainer.style.display = 'block';
                setTimeout(() => addressContainer.style.opacity = '1', 10);
                addressInput.setAttribute('required', 'true');
            }

            // Render empty cart state
            if (currentCart.length === 0) {
                checkoutContainer.innerHTML = `
                    <div class="flex flex-col items-center justify-center py-6 text-gray-400">
                        <i class="fa-solid fa-basket-shopping text-4xl mb-3 opacity-50"></i>
                        <p class="font-bold text-sm">Your cart is empty.</p>
                    </div>`;
                document.getElementById('checkout-subtotal').innerText = 'Rs. 0';
                document.getElementById('checkout-delivery-fee').innerText = 'Rs. 0';
                document.getElementById('checkout-total').innerText = 'Rs. 0';
                
                const btn = document.getElementById('place-order-btn');
                btn.disabled = true;
                btn.classList.replace('bg-firebox', 'bg-gray-500');
                btn.classList.replace('hover:bg-red-700', 'hover:bg-gray-600');
                btn.innerHTML = 'Cart is Empty';
                return;
            }

            // Render Items
            checkoutContainer.innerHTML = '';
            currentCart.forEach(item => {
                subtotal += (item.price * item.quantity);
                checkoutContainer.innerHTML += `
                    <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-xl">
                        <div class="flex items-center gap-3">
                            <div class="relative w-14 h-14 rounded-lg overflow-hidden border border-white/20 shrink-0 shadow-sm">
                                <img src="${item.img}" class="w-full h-full object-cover">
                                <span class="absolute top-0 right-0 bg-firebox text-white text-[10px] font-bold px-1.5 rounded-bl-lg">${item.quantity}x</span>
                            </div>
                            <div>
                                <h4 class="text-xs md:text-sm font-black text-gray-900 dark:text-white uppercase leading-tight line-clamp-1">${item.name}</h4>
                                <p class="text-xs text-gray-500 dark:text-gray-400 font-bold mt-0.5">Rs. ${item.price}</p>
                            </div>
                        </div>
                        <span class="font-black text-gray-900 dark:text-white text-sm shrink-0">Rs. ${item.price * item.quantity}</span>
                    </div>
                `;
            });

            // Update Bill Display
            document.getElementById('checkout-subtotal').innerText = `Rs. ${subtotal}`;
            document.getElementById('checkout-delivery-fee').innerText = deliveryFee === 0 ? 'Free' : `Rs. ${deliveryFee}`;
            document.getElementById('checkout-total').innerText = `Rs. ${subtotal + deliveryFee}`;
        }

        // 1. Initial Render
        renderCheckout();
        
        // 2. Listen to Delivery/Takeaway changes
        document.querySelectorAll('input[name="delivery_method"]').forEach(radio => {
            radio.addEventListener('change', renderCheckout);
        });

        // 3. Handle Form Submission
        document.getElementById('checkout-form').addEventListener('submit', (e) => {
            e.preventDefault(); // Rok do normal form submission ko
            
            let cartData = JSON.parse(localStorage.getItem('firebox_cart')) || [];
            if (cartData.length === 0) return;

            const btn = document.getElementById('place-order-btn');
            const originalHTML = btn.innerHTML;
            
            // Animation for button
            btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing...`;
            btn.disabled = true;

            setTimeout(() => {
                btn.classList.replace('bg-firebox', 'bg-green-600');
                btn.classList.replace('border-red-500/50', 'border-green-500/50');
                btn.classList.replace('shadow-[0_5px_20px_rgba(220,38,38,0.4)]', 'shadow-[0_5px_20px_rgba(22,163,74,0.4)]');
                btn.innerHTML = `<i class="fa-solid fa-check-circle"></i> Order Confirmed!`;
                
                // Hum ne idhar function banaya tha toast dikhane ka
                if(typeof showToast === "function") {
                    showToast("Order placed successfully! Redirecting...", "success");
                } else {
                    alert("Order placed successfully!");
                }

                // Cart clear karo
                localStorage.removeItem('firebox_cart');
                
                // 2 second baad Home page par wapis
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
                
            }, 1500);
        });
    }
});