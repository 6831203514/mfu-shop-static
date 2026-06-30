// Product catalog. Photos sourced from Unsplash (free under the Unsplash License).
(function (root) {
  function photo(id, w) {
    w = w || 800;
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + w + '&q=80';
  }

  var categories = ['Uniform', 'Books', 'Stationery', 'Sports'];

  var products = [
    { id: 'u-polo',     name: 'University Polo Shirt',  description: 'Embroidered crest, breathable cotton blend.', price: 320,  category: 'Uniform',    image: photo('photo-1598308793297-6c63a46ff0dd') },
    { id: 'u-blazer',   name: 'Faculty Blazer',         description: 'Tailored fit with faculty colors trim.',      price: 1290, category: 'Uniform',    image: photo('photo-1535891169584-75bcaf12e964') },
    { id: 'u-trousers', name: 'Black Uniform Trousers', description: 'Durable, adjustable waist for daily wear.',   price: 590,  category: 'Uniform',    image: photo('photo-1780291366347-f0191b9405f2') },
    { id: 'u-skirt',    name: 'Pleated Uniform Skirt',  description: 'Classic cut, knee-length.',                   price: 550,  category: 'Uniform',    image: photo('photo-1762343041454-8f1fdd459811') },

    { id: 'b-math',    name: 'Calculus I Textbook',    description: 'Approved textbook with practice sets.',   price: 350, category: 'Books', image: photo('photo-1754304342428-b7c71f6811d2') },
    { id: 'b-bio',     name: 'General Biology',        description: 'Full-color diagrams and lab notes.',      price: 420, category: 'Books', image: photo('photo-1618468121353-aaa41d8fb2e0') },
    { id: 'b-lit',     name: 'Thai Literature Reader', description: 'Curated essays and short stories.',       price: 280, category: 'Books', image: photo('photo-1457369804613-52c61a468e7d') },
    { id: 'b-planner', name: 'Student Planner 2026',   description: 'Weekly layout with timetable pages.',     price: 150, category: 'Books', image: photo('photo-1435527173128-983b87201f4d') },

    { id: 's-notebook', name: 'A5 Ruled Notebook',     description: '80 sheets, soft-touch cover.',            price: 45,  category: 'Stationery', image: photo('photo-1612367980327-7454a7276aa7') },
    { id: 's-pens',     name: 'Gel Pen Pack (10)',     description: 'Smooth ink, assorted colors.',            price: 120, category: 'Stationery', image: photo('photo-1527597771870-8f1e06ff8d8c') },
    { id: 's-calc',     name: 'Scientific Calculator', description: '240+ functions, exam approved.',          price: 650, category: 'Stationery', image: photo('photo-1574607383077-47ddc2dc51c4') },
    { id: 's-bag',      name: 'Canvas Backpack',       description: 'Padded straps, fits a 15" laptop.',       price: 890, category: 'Stationery', image: photo('photo-1568247067952-eab2ce84a349') },

    { id: 'p-shorts', name: 'PE Shorts',              description: 'Lightweight, quick-dry fabric.',           price: 220, category: 'Sports', image: photo('photo-1554139844-af2fc8ad3a3a') },
    { id: 'p-tee',    name: 'Faculty Sports Tee',     description: 'Moisture-wicking fabric in faculty colors.',price: 250, category: 'Sports', image: photo('photo-1624373607006-348f61ea2d76') },
    { id: 'p-bottle', name: 'Steel Water Bottle',     description: '750ml, keeps drinks cold for 12h.',        price: 290, category: 'Sports', image: photo('photo-1544003484-3cd181d17917') },
    { id: 'p-socks',  name: 'Sports Socks (3 pairs)', description: 'Cushioned heel, ankle length.',            price: 130, category: 'Sports', image: photo('photo-1615486364462-ef6363adbc18') }
  ];

  root.SHOP = { categories: categories, products: products };
})(window);
