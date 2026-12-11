const shoes = [
  {
    "name": "Brooks Ghost 17",
    "category": "Daily trainers",
    "description": "Soft cushioning for easy runs and everyday mileage.",
    "image": "ghost17.jpeg",
    "source": "https://brooksrunning.co.jp/cdn/shop/files/120431_151_L_Ghost_17.jpg?v=1750744842&width=856",
    "alt": "Brooks Ghost 17 side view"
  },
  {
    "name": "Nike Pegasus 41",
    "category": "Daily trainers",
    "description": "Versatile cushioning for daily training.",
    "image": "pegasus41.jpeg",
    "source": "https://www.misterrunning.com/images/2024-media-05/nike-pegasus-41-scarpe-da-running-uomo-black-white-anthracite-fd2722-002_A.jpg",
    "alt": "Nike Pegasus 41 side view"
  },
  {
    "name": "Brooks Hyperion Max 2",
    "category": "Daily trainers",
    "description": "Responsive training shoe for tempo runs and faster workouts.",
    "image": "hyperionmax2.jpeg",
    "source": "https://brooksrunning.co.jp/cdn/shop/files/110434_443_L_Hyperion_Max_2.jpg?v=1718166440&width=1000",
    "alt": "Brooks Hyperion Max 2 side view"
  },
  {
    "name": "Brooks Hyperion Elite 4",
    "category": "Racing shoes",
    "description": "Carbon-plated road racing shoe for competitive efforts.",
    "image": "hyperionelite4.jpeg",
    "source": "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1715180718-71KY5CrULAL.jpg?resize=980%3A%2A",
    "alt": "Brooks Hyperion Elite 4 side view"
  },
  {
    "name": "Nike Vaporfly 4",
    "category": "Racing shoes",
    "description": "Lightweight carbon-plated shoe for road racing.",
    "image": "vaporfly4.jpeg",
    "source": "https://www.run4it.com/cdn/shop/files/HF6414-001-M-Nike-Vaporfly4-lateral-view.jpg?v=1742296366",
    "alt": "Nike Vaporfly 4 side view"
  },
  {
    "name": "Adidas Adizero Adios Pro 4",
    "category": "Racing shoes",
    "description": "Responsive racing shoe for longer road races.",
    "image": "adiospro4.jpeg",
    "source": "https://www.paceathletic.com/cdn/shop/files/Mens-adidas-Adizero-Adios-Pro-4-CloudWhite_PureTeal_Carbon-JR1267.jpg?v=1751241364&width=1701",
    "alt": "Adidas Adizero Adios Pro 4 side view"
  },
  {
    "name": "Nike Maxfly 2",
    "category": "Track spikes",
    "description": "Aggressive sprint spike for 100 to 400 meter races.",
    "image": "maxfly2.jpeg",
    "source": "https://thumbnail.image.rakuten.co.jp/%400_mall/raise-sneaker/cabinet/10177443/fd8395-800_0.jpg?_ex=1024x1024",
    "alt": "Nike Maxfly 2 side view"
  },
  {
    "name": "Nike Victory 2",
    "category": "Track spikes",
    "description": "Responsive spike for middle-distance racing.",
    "image": "victory2.jpeg",
    "source": "https://cdn.evrysz.net/1000x1000/1/nike-victory-2-track-field-langstrecken-spikes-fd8411101.png",
    "alt": "Nike Victory 2 side view"
  },
  {
    "name": "Nike Dragonfly 2",
    "category": "Track spikes",
    "description": "Lightweight spike for distance track races.",
    "image": "dragonfly2.jpeg",
    "source": "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto%2Cq_auto%3Aeco%2Cc_scale%2Cw_300%2Cu_9ddf04c7-2a9a-4d76-add1-d15af8f0263d%2Cc_scale%2Cfl_relative%2Cw_1.0%2Ch_1.0%2Cfl_layer_apply/5f272410-1171-44b9-a404-acfda1f27152/ZOOMX%2BDRAGONFLY%2B2.png",
    "alt": "Nike Dragonfly 2 side view"
  }
];
let filtered = shoes;
let current = 0;
let timer = null;
function showShoe(index) {
 current = (index + filtered.length) % filtered.length;
 const shoe = filtered[current];
 const img = document.getElementById('shoe-image');
 img.alt = shoe.alt; img.src = shoe.image;
 document.getElementById('shoe-name').textContent = shoe.name;
 document.getElementById('shoe-category').textContent = shoe.category;
 document.getElementById('shoe-description').textContent = shoe.description;
 document.getElementById('shoe-count').textContent = (current + 1) + ' of ' + filtered.length;
 document.getElementById('photo-source').href = shoe.source;
}
document.getElementById('previous').onclick = () => showShoe(current - 1);
document.getElementById('next').onclick = () => showShoe(current + 1);
document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => {
 filtered = button.dataset.category === 'All' ? shoes : shoes.filter(s => s.category === button.dataset.category);
 document.querySelectorAll('[data-category]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
 showShoe(0);
}));
document.getElementById('play').onclick = function () {
 if (timer !== null) { clearInterval(timer); timer = null; this.textContent = 'Play slideshow'; }
 else { timer = setInterval(() => showShoe(current + 1), 5000); this.textContent = 'Pause slideshow'; }
};
showShoe(0);
