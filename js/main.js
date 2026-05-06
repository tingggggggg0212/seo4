const products = [
    // Embroidery
    { id: 1, category: 'embroidery', name: 'Vintage Floral Hoop', price: '$45.00', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=800&q=80', description: 'Hand-stitched vintage floral design on premium linen. Includes a 6-inch bamboo hoop.' },
    { id: 2, category: 'embroidery', name: 'Golden Sun Scarf', price: '$85.00', image: 'https://images.unsplash.com/photo-1594913366159-1832ffef8074?auto=format&fit=crop&w=800&q=80', description: 'Luxurious silk scarf with intricate golden thread embroidery inspired by the Mediterranean sun.' },
    { id: 3, category: 'embroidery', name: 'Botanical Wall Art', price: '$65.00', image: 'https://images.unsplash.com/photo-1594913785162-e6783281031a?auto=format&fit=crop&w=800&q=80', description: 'Large scale botanical embroidery featuring various fern species and moss textures.' },
    { id: 4, category: 'embroidery', name: 'Custom Pet Portrait', price: '$120.00', image: 'https://images.unsplash.com/photo-1594913785210-98b240483ef2?auto=format&fit=crop&w=800&q=80', description: 'Hyper-realistic embroidery of your beloved pet. Handcrafted with over 50 shades of silk thread.' },

    // Yarn
    { id: 5, category: 'yarn', name: 'Chunky Cloud Blanket', price: '$150.00', image: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=800&q=80', description: 'Our signature oversized knit blanket, made from 100% sustainably sourced merino wool.' },
    { id: 6, category: 'yarn', name: 'Ocean Blue Skeins', price: '$28.00', image: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&w=800&q=80', description: 'Hand-dyed organic wool yarn in a gradient of deep sea blues and turquoise.' },
    { id: 7, category: 'yarn', name: 'Crochet Fox Plush', price: '$35.00', image: 'https://images.unsplash.com/photo-1557161181-b59097c6a242?auto=format&fit=crop&w=800&q=80', description: 'Adorable handmade amigurumi fox. Soft, durable, and perfect for all ages.' },
    { id: 8, category: 'yarn', name: 'Cable Knit Beanie', price: '$40.00', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=800&q=80', description: 'Classic mustard yellow beanie with a sophisticated cable knit pattern and faux fur pom-pom.' },

    // Sewing
    { id: 9, category: 'sewing', name: 'Linen Tote Bag', price: '$32.00', image: 'https://images.unsplash.com/photo-1550505393-2c50ec2513c0?auto=format&fit=crop&w=800&q=80', description: 'Eco-friendly heavy-weight linen tote with reinforced stitching and internal pockets.' },
    { id: 10, category: 'sewing', name: 'Artisan Apron', price: '$55.00', image: 'https://images.unsplash.com/photo-1528476513691-07e6f563d97f?auto=format&fit=crop&w=800&q=80', description: 'Professional grade waxed canvas apron with leather straps. Designed for makers.' },
    { id: 11, category: 'sewing', name: 'Silk Sleep Mask', price: '$25.00', image: 'https://images.unsplash.com/photo-1511210870535-4927f8065097?auto=format&fit=crop&w=800&q=80', description: '100% mulberry silk sleep mask, hand-sewn for ultimate comfort and skin health.' },
    { id: 12, category: 'sewing', name: 'Kids Patchwork Quilt', price: '$180.00', image: 'https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?auto=format&fit=crop&w=800&q=80', description: 'One-of-a-kind patchwork quilt made from vintage fabric scraps and organic cotton batting.' },

    // Beads
    { id: 13, category: 'beads', name: 'Glass Seed Earrings', price: '$38.00', image: 'https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=800&q=80', description: 'Delicate fringed earrings made with Japanese glass seed beads and 14k gold-filled wire.' },
    { id: 14, category: 'beads', name: 'Crystal Cuff Bracelet', price: '$75.00', image: 'https://images.unsplash.com/photo-1602752250015-52934bc45613?auto=format&fit=crop&w=800&q=80', description: 'Statement cuff featuring hand-woven Swarovski crystals and raw brass accents.' },
    { id: 15, category: 'beads', name: 'Minimalist Pearl Choker', price: '$50.00', image: 'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?auto=format&fit=crop&w=800&q=80', description: 'Freshwater pearls on a dainty gold chain. A timeless piece of handmade jewelry.' },
    { id: 16, category: 'beads', name: 'Bohemian Beaded Belt', price: '$95.00', image: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=800&q=80', description: 'Intricately beaded belt with tribal motifs and genuine leather finish.' }
];

function renderProducts(filter = 'all', containerId = 'products-container') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const filtered = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    container.innerHTML = filtered.map(p => `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${p.id}'">
            <div class="product-img-wrapper">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="product-info">
                <p class="product-category">${p.category}</p>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-price">${p.price}</p>
            </div>
        </div>
    `).join('');
}

function loadProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const product = products.find(p => p.id === id);

    if (product) {
        document.getElementById('product-image').src = product.image;
        document.getElementById('product-name').innerText = product.name;
        document.getElementById('product-category').innerText = product.category;
        document.getElementById('product-price').innerText = product.price;
        document.getElementById('product-description').innerText = product.description;
    }
}

// Mobile menu toggle (simple version)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '1rem 5%';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        nav.style.padding = '1.5rem 5%';
        nav.style.boxShadow = 'none';
    }
});
