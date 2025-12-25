// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Hero Parallax Elements
gsap.to(".glass-panel", {
    yPercent: -50,
    ease: "none",
    scrollTrigger: {
        trigger: ".glass-panel",
        start: "top bottom",
        end: "bottom top",
        scrub: true
    },
});

// Reveal Animations
const revealElements = document.querySelectorAll('.group'); // The feature cards

revealElements.forEach((element, index) => {
    gsap.fromTo(element,
        {
            y: 100,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%", // Start when top of element hits 85% of viewport height
            }
        }
    );
});

// Hero Text Reveal
const heroTl = gsap.timeline();
heroTl.from("h1", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
    stagger: 0.1
})
    .from("p", {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    }, "-=1")
    .from(".glass-panel", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)"
    }, "-=1");

// Workflow Tabs Logic
const workflowData = {
    'video-ads': `
        <div class="flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full justify-center opacity-0 scale-95 workflow-item">
            <!-- Node 1: Customer -->
            <div class="relative group bg-white border-2 border-black p-4 w-48 shadow-hard rotate-[-2deg]">
                <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Source</div>
                <div class="aspect-square bg-gray-200 border border-black mb-2 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500">
                </div>
                <div class="font-bold text-xs">Customer Input</div>
            </div>
            
            <!-- Connector -->
            <div class="hidden md:block w-16 h-1 bg-black relative">
                <div class="absolute -right-1 -top-1 w-3 h-3 bg-neon-orange rounded-full border border-black"></div>
            </div>

            <!-- Node 2: AI Processor -->
            <div class="relative group bg-black text-white border-2 border-neon-orange p-4 w-56 shadow-hard rotate-[1deg] z-10">
                <div class="absolute -top-3 -right-3 bg-neon-orange text-black font-bold text-xs px-2 py-1 border border-black transform rotate-12">AI</div>
                <div class="text-[10px] font-bold text-neon-orange uppercase tracking-widest mb-2">Processing</div>
                <div class="bg-gray-900 border border-gray-700 p-2 text-[10px] font-mono mb-2 text-gray-400">
                    > Analysing features...<br>
                    > Applying style transfer...<br>
                    > Generating frames...
                </div>
                <div class="font-bold text-xs">Style Transfer Node</div>
            </div>

            <!-- Connector -->
            <div class="hidden md:block w-16 h-1 bg-black relative">
                <div class="absolute -right-1 -top-1 w-3 h-3 bg-neon-orange rounded-full border border-black"></div>
            </div>

            <!-- Node 3: Result -->
            <div class="relative group bg-white border-2 border-black p-4 w-48 shadow-hard rotate-[2deg]">
                <div class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Output</div>
                <div class="aspect-video bg-gray-200 border border-black mb-2 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop" class="w-full h-full object-cover">
                </div>
                <div class="font-bold text-xs">Generated Ad</div>
            </div>
        </div>
    `,
    'infinite-visuals': `
        <div class="flex flex-col md:flex-row items-center gap-4 w-full justify-center opacity-0 scale-95 workflow-item">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
                <div class="aspect-square bg-white border-2 border-black shadow-hard p-2 rotate-[-1deg] hover:z-10 hover:scale-110 transition-transform">
                    <img src="https://images.unsplash.com/photo-1614728853913-1e2203d9d70e?q=80&w=200&auto=format&fit=crop" class="w-full h-full object-cover border border-black">
                </div>
                <div class="aspect-square bg-white border-2 border-black shadow-hard p-2 rotate-[2deg] hover:z-10 hover:scale-110 transition-transform">
                    <img src="https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=200&auto=format&fit=crop" class="w-full h-full object-cover border border-black">
                </div>
                <div class="aspect-square bg-white border-2 border-black shadow-hard p-2 rotate-[-2deg] hover:z-10 hover:scale-110 transition-transform">
                    <img src="https://images.unsplash.com/photo-1614726365723-49cfae9278b7?q=80&w=200&auto=format&fit=crop" class="w-full h-full object-cover border border-black">
                </div>
                <div class="aspect-square bg-white border-2 border-black shadow-hard p-2 rotate-[1deg] hover:z-10 hover:scale-110 transition-transform">
                     <img src="https://images.unsplash.com/photo-1635322966219-b75ed3a9eb8c?q=80&w=200&auto=format&fit=crop" class="w-full h-full object-cover border border-black">
                </div>
            </div>
        </div>
    `,
    'brand-assets': `
        <div class="flex flex-col items-center gap-8 w-full justify-center opacity-0 scale-95 workflow-item">
            <div class="flex items-center gap-4 bg-white border-2 border-black px-6 py-3 rounded-full shadow-hard">
                 <span class="w-3 h-3 bg-red-500 rounded-full"></span>
                 <span class="font-mono text-sm">training_brand_lora_v2.ckpt</span>
            </div>
            <div class="flex gap-8">
                 <div class="w-32 h-40 bg-white border-2 border-black shadow-hard p-2 rotate-[-5deg]">
                    <div class="w-full h-2/3 bg-gray-100 border border-black mb-2"></div>
                    <div class="h-2 w-2/3 bg-gray-200"></div>
                 </div>
                 <div class="w-32 h-40 bg-white border-2 border-black shadow-hard p-2 rotate-[5deg]">
                    <div class="w-full h-2/3 bg-gray-100 border border-black mb-2"></div>
                    <div class="h-2 w-2/3 bg-gray-200"></div>
                 </div>
            </div>
        </div>
    `
};

const contentContainer = document.getElementById('workflow-content');
const tabs = document.querySelectorAll('.workflow-tab');

function renderWorkflow(type) {
    // Update content
    contentContainer.innerHTML = workflowData[type];

    // Animate in
    gsap.to(".workflow-item", {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.2)"
    });
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const type = tab.dataset.tab;

        // Update tab styles
        tabs.forEach(t => {
            if (t.dataset.tab === type) {
                t.classList.add('bg-neon-orange', 'text-white');
                t.classList.remove('bg-white', 'text-black');
            } else {
                t.classList.remove('bg-neon-orange', 'text-white');
                t.classList.add('bg-white', 'text-black');
            }
        });

        // Render
        renderWorkflow(type);
    });
});

// Initial Render
renderWorkflow('video-ads');


// Pricing Toggle Logic
const toggleBtn = document.getElementById('billing-toggle');
const labelMonthly = document.getElementById('label-monthly');
const labelYearly = document.getElementById('label-yearly');
const priceNumbers = document.querySelectorAll('.count-up');
let isYearly = false;

toggleBtn.addEventListener('click', () => {
    isYearly = !isYearly;
    const knob = toggleBtn.querySelector('div');

    if (isYearly) {
        // Switch to Yearly
        knob.style.transform = 'translateX(100%)'; // Move knob right
        toggleBtn.classList.remove('bg-gray-200');
        toggleBtn.classList.add('bg-neon-orange');

        labelYearly.classList.add('text-neon-orange');
        labelMonthly.classList.remove('text-neon-orange');
        labelMonthly.classList.add('text-gray-400');

        // Update Prices
        priceNumbers.forEach(el => {
            const newVal = el.dataset.yearly;
            animateValue(el, parseInt(el.textContent), parseInt(newVal), 500);
        });

    } else {
        // Switch to Monthly
        knob.style.transform = 'translateX(0)'; // Move knob left
        toggleBtn.classList.add('bg-gray-200');
        toggleBtn.classList.remove('bg-neon-orange');

        labelMonthly.classList.add('text-black'); // Reset or highlight?
        labelMonthly.classList.remove('text-gray-400');
        labelYearly.classList.remove('text-neon-orange');

        // Update Prices
        priceNumbers.forEach(el => {
            const newVal = el.dataset.monthly;
            animateValue(el, parseInt(el.textContent), parseInt(newVal), 500);
        });
    }
});

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
