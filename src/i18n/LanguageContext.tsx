import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type Language = 'id' | 'en'

const STORAGE_KEY = 'dapur-laras-language'

type Dictionary = Record<string, string>

const dictionaries: Record<Language, Dictionary> = {
  id: {
    'meta.title': 'Dapur Laras — Ragam Sambal Autentik Nusantara',
    'meta.description':
      'Dapur Laras menghadirkan sambal autentik dari berbagai daerah Indonesia, diracik dengan bahan pilihan dan cerita Nusantara.',
    'brand.tagline': 'Sambal Nusantara',
    'topbar.note': 'Dikirim dari Yogyakarta',
    'nav.aria': 'Navigasi utama',
    'nav.menu': 'Navigasi',
    'nav.collection': 'Koleksi',
    'nav.story': 'Cerita',
    'nav.why': 'Keunggulan',
    'nav.location': 'Lokasi',
    'nav.contact': 'Kontak',
    'nav.search': 'Cari koleksi sambal',
    'nav.cart': 'Buka keranjang',
    'nav.cartEmpty': 'Keranjang belanja',
    'nav.order': 'Pilih sambal',
    'nav.mobileTitle': 'Jelajahi Dapur Laras',
    'nav.current': 'Aktif',
    'language.label': 'Bahasa',
    'language.switchTo': 'Ganti ke English',
    'splash.skip': 'Lewati',
    'splash.enter': 'Masuk ke Dapur Laras',
    'splash.fallback': 'Autoplay tidak tersedia. Mulai pengalaman.',
    'splash.loading': 'Menyiapkan pengalaman Dapur Laras',
    'splash.replay': 'Putar ulang intro',
    'hero.eyebrow': 'Sambal artisanal · Nusantara',
    'hero.titleLead': 'Pedas yang',
    'hero.titleAccent': 'bercerita.',
    'hero.titleTail': 'Dari Indonesia, untuk meja Anda.',
    'hero.intro':
      'Dapur Laras menjelajahi dapur-dapur daerah untuk menemukan karakter sambal yang sesungguhnya, dari dataran Sumatra hingga pesisir Manado.',
    'hero.cta': 'Jelajahi koleksi',
    'hero.secondary': 'Kenali cerita kami',
    'hero.scroll': 'Gulir untuk menyelami',
    'hero.cardCaption': 'Diulek perlahan. Dimasak dengan sabar.',
    'hero.origin': 'Lima daerah. Lima karakter.',
    'hero.quote': 'Rempah adalah bahasa, dan setiap daerah punya aksen yang berbeda.',
    'hero.quoteLabel': 'Catatan dari dapur',
    'story.eyebrow': 'Filosofi kami',
    'story.title': 'Sambal adalah cara Indonesia',
    'story.titleAccent': 'memperkenalkan diri.',
    'story.body':
      'Di setiap dapur daerah, kencur, daun jeruk, cabai, dan api kecil berubah menjadi bahasa yang berbeda-beda. Dapur Laras merawat perbedaan itu. Kami menumbuk, menumis, dan memasak dengan sabar agar setiap varian tetap setia pada daerah asalnya — bukan sekadar pedas, tetapi punya karakter.',
    'story.pull':
      'Kami percaya sambal yang baik harus membuat Anda menoleh pada suapan kedua.',
    'story.pointOne': 'Cabai pilihan dari petani lokal',
    'story.pointTwo': 'Racikan bertahap di dapur kecil kami',
    'story.pointThree': 'Dikemas rapi dalam jar kaca',
    'story.recognition': 'Koleksi sambal Nusantara',
    'story.imageAlt': 'Racikan sambal dan rempah segar di atas meja kayu',
    'story.caption': 'Bumbu, cabai, dan kesabaran — tiga hal yang tak pernah kami hemat.',
    'collection.eyebrow': 'Koleksi pilihan',
    'collection.title': 'Temukan rasa',
    'collection.titleAccent': 'yang paling Anda.',
    'collection.description':
      'Lima karakter, lima asal. Dari Sumatra hingga Bali, pilih yang sesuai lidah Anda, lalu pesan langsung.',
    'collection.view': 'Lihat detail',
    'collection.add': 'Tambah ke keranjang',
    'collection.order': 'Pesan via WhatsApp',
    'collection.orderInstagram': 'Tanya via Instagram',
    'collection.heat': 'Tingkat pedas',
    'collection.from': 'Per jar',
    'collection.originLabel': 'Asal',
    'collection.browseNote': 'Klik kartu untuk membaca cerita, saran penyajian, dan detail kemasan.',
    'collection.badge': 'Pilihan dapur',
    'finder.trigger': 'Temukan sambal favoritmu',
    'finder.title': 'Cocokkan dengan seleramu',
    'finder.description':
      'Pilih tingkat pedas dan profil rasa. Rekomendasi memakai karakter varian yang tercantum.',
    'finder.heatLabel': 'Tingkat pedas yang kamu suka',
    'finder.heatGentle': 'Lebih ringan',
    'finder.heatBalanced': 'Sedang',
    'finder.heatStrong': 'Pedas kuat',
    'finder.flavorLabel': 'Profil rasa (opsional)',
    'finder.flavorAny': 'Semua profil',
    'finder.recommendation': 'Rekomendasi untukmu',
    'finder.detail': 'Lihat detail',
    'experience.eyebrow': 'Pengalaman tiga dimensi',
    'experience.title': 'Putar, amati,',
    'experience.titleAccent': 'pilih rasa Anda.',
    'experience.description':
      'Setiap jar punya tekstur dan karakter. Seret untuk memutar koleksi, gunakan keyboard untuk berpindah varian, lalu pilih yang paling menggoda.',
    'experience.drag': 'Seret untuk memutar',
    'experience.previous': 'Varian sebelumnya',
    'experience.next': 'Varian berikutnya',
    'experience.select': 'Pilih varian untuk dilihat dalam 3D',
    'experience.detail': 'Baca selengkapnya',
    'experience.auto': 'Putar otomatis',
    'experience.manual': 'Pilih manual',
    'experience.fallback': 'Tampilan foto tersedia untuk perangkat ini.',
    'experience.3dHint': 'Teksur dan lambung jar dipetakan pada objek 3D asli.',
    'experience.recipe': 'Catatan rasa',
    'experience.packaging': 'Kemasan',
    'experience.cta': 'Pilih varian ini',
    'values.eyebrow': 'Mengapa Dapur Laras',
    'values.title': 'Dari dapur kecil,',
    'values.titleAccent': 'dengan perhatian besar.',
    'values.description':
      'Kami fokus pada tiga hal sederhana: rasa yang jujur, kemasan yang melindungi, dan layanan yang membuat memesan terasa mudah.',
    'values.packagingTitle': 'Kemasan aman',
    'values.packagingBody':
      'Setiap jar dibungkus dengan gelembung pelindung dan disusun di dalam kardus agar sambal tetap utuh sampai di tangan Anda.',
    'values.protectionTitle': 'Perlindungan ekstra',
    'values.protectionBody':
      'Lapisan bantalan tambahan dirancang untuk mengurangi risiko pecah dan gores selama perjalanan.',
    'values.careTitle': 'Diracik dengan teliti',
    'values.careBody':
      'Pesanan disiapkan satu per satu dengan pemeriksaan mutu sebelum dikemas dan dikirim.',
    'values.flavorTitle': 'Rasa autentik Nusantara',
    'values.flavorBody':
      'Setiap varian terinspirasi resep daerah yang dikembangkan dengan bahan pilihan dan teknik tradisional.',
    'values.orderingTitle': 'Pemesanan mudah',
    'values.orderingBody':
      'Pilih varian favorit, masukkan ke keranjang, lalu hubungi kami untuk mengonfirmasi harga dan ketersediaannya.',
    'values.note': 'Kami tidak menjanjikan pengiriman instan. Kami hanya mengemas sebaik mungkin dan berkomunikasi dengan jujur.',
    'serving.eyebrow': 'Inspirasi penyajian',
    'serving.title': 'Satu sendok,',
    'serving.titleAccent': 'banyak suasana.',
    'serving.description':
      'Sambal bukan sekadar pendamping. Ia pembuka percakapan di meja makan, teman makan siang cepat, dan oleh-oleh yang membawa Anda kembali ke suatu tempat.',
    'serving.breakfastTitle': 'Nasi hangat & telur',
    'serving.breakfastBody': 'Sambal Ijo atau Bajak untuk sarapan yang langsung membangunkan selera.',
    'serving.breakfastTag': 'Pagi yang hangat',
    'serving.dinnerTitle': 'Ikan bakar & nasi',
    'serving.dinnerBody': 'Andaliman memberi aroma sitrus pada ikan bakar; Roa menambah asap.',
    'serving.dinnerTag': 'Makan malam',
    'serving.sharingTitle': 'Meja bersama',
    'serving.sharingBody': 'Sajikan beberapa varian dalam mangkuk kecil dan biarkan semua orang memilih favoritnya.',
    'serving.sharingTag': 'Berbagi cerita',
    'serving.quote': 'Layani sambal seperti you layani saus: di suhu ruang, dengan sendok bersih.',
    'packaging.eyebrow': 'Kemasan & pengiriman',
    'packaging.title': 'Dibungkus',
    'packaging.titleAccent': 'dengan hati.',
    'packaging.body':
      'Jar kaca, gelembung pelindung, lapisan bantalan, dan kardus yang kokoh. Kami memilih kemasan yang melindungi sambal, bukan menutupi keindahannya.',
    'packaging.stepOneTitle': 'Dibalut gelembung',
    'packaging.stepOneBody': 'Melindungi jar dari benturan selama pengiriman.',
    'packaging.stepTwoTitle': 'Lapisan bantalan',
    'packaging.stepTwoBody': 'Mengurangi risiko jar bergeser di dalam kardus.',
    'packaging.stepThreeTitle': 'Kardus pelindung',
    'packaging.stepThreeBody': 'Disusun rapat untuk menjaga posisi dan orientasi jar.',
    'packaging.imageAlt': 'Kemasan sambal Dapur Laras dengan lapisan pelindung',
    'packaging.note': 'Tanyakan ongkos kirim dan ketersediaan produk sebelum melakukan pemesanan.',
    'map.eyebrow': 'Dari Yogyakarta',
    'map.title': 'Lokasi & informasi',
    'map.titleAccent': 'pemesanan.',
    'map.label': 'Area Dapur Laras',
    'map.open': 'Buka di Google Maps',
    'map.titleLabel': 'Dapur Laras di Yogyakarta',
    'map.iframeTitle': 'Area Dapur Laras di Yogyakarta',
    'contact.eyebrow': 'Mari terhubung',
    'contact.title': 'Siap mencoba',
    'contact.titleAccent': 'rasa Nusantara?',
    'contact.body':
      'Hubungi kami untuk pertanyaan stok, pilihan varian, atau pemesanan dalam jumlah banyak. Kami akan membantu memilih sambal yang cocok untuk Anda.',
    'contact.cta': 'Pesan melalui WhatsApp',
    'contact.ctaInstagram': 'Hubungi lewat Instagram',
    'contact.ctaNote': 'Tanyakan ketersediaan varian, harga, dan pengiriman.',
    'contact.instagram': 'Instagram',
    'contact.hoursTitle': 'Jam operasional',
    'contact.hoursBody': 'Senin–Sabtu, pukul 09.00–17.00 WIB. Balasan WhatsApp di luar jam tersebut akan dijawab pada hari kerja berikutnya.',
    'contact.addressTitle': 'Area produksi',
    'contact.addressBody': 'Yogyakarta. Alamat lengkap akan dibagikan saat konfirmasi pesanan.',
    'footer.explore': 'Jelajahi',
    'footer.contact': 'Hubungi',
    'footer.follow': 'Ikuti cerita kami',
    'footer.note': 'Dibuat dalam semangat rasa, rempah, dan kebersamaan.',
    'footer.rights': 'Seluruh hak cipta dilindungi.',
    'footer.map': 'Peta lokasi',
    'footer.desc':
      'Sambal artisanal yang membawa karakter dapur daerah Indonesia ke meja makan Anda.',
    'product.origin': 'Asal daerah',
    'product.heat': 'Tingkat pedas',
    'product.flavors': 'Profil rasa',
    'product.ingredients': 'Bahan utama khas daerah',
    'product.descriptionTitle': 'Tentang sambal ini',
    'product.storyTitle': 'Dari dapurnya',
    'product.servingTitle': 'Saran penyajian',
    'product.benefitsTitle': 'Yang istimewa',
    'product.packagingTitle': 'Kemasan & berat',
    'product.packagingLabel': 'Kemasan',
    'product.weightLabel': 'Berat bersih',
    'product.priceLabel': 'Harga per jar',
    'product.priceNote': 'Harga dan ketersediaan dikonfirmasi saat pemesanan.',
    'product.priceOnRequest': 'Hubungi kami untuk informasi harga',
    'product.quantity': 'Jumlah',
    'product.minus': 'Kurangi jumlah',
    'product.plus': 'Tambah jumlah',
    'product.add': 'Tambah ke keranjang',
    'product.order': 'Pesan via WhatsApp',
    'product.orderInstagram': 'Tanya lewat Instagram',
    'product.close': 'Tutup detail produk',
    'product.imageAlt': 'Jar sambal',
    'cart.title': 'Keranjang Anda',
    'cart.eyebrow': 'Rangkuman pesanan',
    'cart.close': 'Tutup keranjang',
    'cart.emptyTitle': 'Keranjang masih kosong',
    'cart.emptyBody': 'Jelajahi koleksi dan pilih sambal yang paling sesuai dengan selera Anda.',
    'cart.browse': 'Lihat koleksi',
    'cart.remove': 'Hapus',
    'cart.subtotal': 'Subtotal',
    'cart.total': 'Total',
    'cart.priceNote': 'Harga, ketersediaan, dan ongkos kirim dikonfirmasi sebelum pesanan diproses.',
    'cart.checkout': 'Lanjut ke WhatsApp',
    'cart.checkoutInstagram': 'Lanjut lewat Instagram',
    'cart.instagramNote': 'Sebutkan varian dan jumlah pesanan saat menghubungi kami.',
    'cart.continue': 'Lanjut belanja',
    'cart.item': 'jar',
    'search.title': 'Cari sambal',
    'search.placeholder': 'Lalu apa yang ingin Anda masak?',
    'search.empty': 'Tidak ada varian yang cocok. Coba kata kunci lain.',
    'search.titleResult': 'Hasil pencarian',
    'search.suggestions': 'Saran',
    'search.close': 'Tutup pencarian',
    'search.all': 'Lihat semua',
    'search.origin': 'Asal',
    'search.none': 'Belum ada hasil.',
    'common.id': 'Bahasa Indonesia',
    'common.en': 'English',
    'whatsapp.product': 'Halo Dapur Laras, saya tertarik memesan',
    'whatsapp.general': 'Halo Dapur Laras, saya ingin bertanya tentang koleksi sambal Nusantara.',
    'whatsapp.cartIntro': 'Halo Dapur Laras, saya ingin memesan:',
    'whatsapp.cartOutro': 'Mohon konfirmasi harga, ketersediaan, dan ongkos kirim.',
  },
  en: {
    'meta.title': 'Dapur Laras — Authentic Nusantara Sambal',
    'meta.description':
      'Dapur Laras brings authentic Indonesian regional sambal to your table, crafted with considered ingredients and stories from the archipelago.',
    'brand.tagline': 'Nusantara sambal',
    'topbar.note': 'Shipping from Yogyakarta',
    'nav.aria': 'Main navigation',
    'nav.menu': 'Navigation',
    'nav.collection': 'Collection',
    'nav.story': 'Story',
    'nav.why': 'Why us',
    'nav.location': 'Location',
    'nav.contact': 'Contact',
    'nav.search': 'Search the sambal collection',
    'nav.cart': 'Open shopping cart',
    'nav.cartEmpty': 'Shopping cart',
    'nav.order': 'Choose a sambal',
    'nav.mobileTitle': 'Explore Dapur Laras',
    'nav.current': 'Current',
    'language.label': 'Language',
    'language.switchTo': 'Switch to Bahasa Indonesia',
    'splash.skip': 'Skip',
    'splash.enter': 'Enter Dapur Laras',
    'splash.fallback': 'Autoplay is unavailable. Start the experience.',
    'splash.loading': 'Preparing the Dapur Laras experience',
    'splash.replay': 'Replay intro',
    'hero.eyebrow': 'Artisanal sambal · Nusantara',
    'hero.titleLead': 'Heat that',
    'hero.titleAccent': 'tells a story.',
    'hero.titleTail': 'From Indonesia, for your table.',
    'hero.intro':
      'Dapur Laras explores regional kitchens to find the true character of sambal, from the highlands of Sumatra to the coast of Manado.',
    'hero.cta': 'Explore the collection',
    'hero.secondary': 'Meet our kitchen',
    'hero.scroll': 'Scroll to discover',
    'hero.cardCaption': 'Pounded by hand. Cooked with patience.',
    'hero.origin': 'Five regions. Five characters.',
    'hero.quote': 'Spice is a language, and each region carries a different accent.',
    'hero.quoteLabel': 'A note from the kitchen',
    'story.eyebrow': 'Our philosophy',
    'story.title': 'Sambal is how Indonesia',
    'story.titleAccent': 'introduces itself.',
    'story.body':
      'In kitchens across the archipelago, kencur, makrut lime, chilli, and a low flame become different dialects of heat. Dapur Laras honours those differences. We crush, fry, and simmer with patience so each variant stays true to its home — never just hot, always full of character.',
    'story.pull':
      'We believe a good sambal should make you pause, then reach for a second spoonful.',
    'story.pointOne': 'Chillies selected from local growers',
    'story.pointTwo': 'Small-batch cooking, layered by hand',
    'story.pointThree': 'Finished in protective glass jars',
    'story.recognition': 'Nusantara sambal collection',
    'story.imageAlt': 'Sambal ingredients and fresh spices on a wooden table',
    'story.caption': 'Spice, chillies, and patience — the three things we never ration.',
    'collection.eyebrow': 'The collection',
    'collection.title': 'Find the heat',
    'collection.titleAccent': 'that feels like you.',
    'collection.description':
      'Five characters, five origins. From Sumatra to Bali, choose the one that suits your palate, then order it directly.',
    'collection.view': 'View details',
    'collection.add': 'Add to cart',
    'collection.order': 'Order on WhatsApp',
    'collection.orderInstagram': 'Ask via Instagram',
    'collection.heat': 'Heat level',
    'collection.from': 'Per jar',
    'collection.originLabel': 'Origin',
    'collection.browseNote': 'Open any card for its story, serving ideas, and packaging details.',
    'collection.badge': 'Kitchen pick',
    'finder.trigger': 'Find your sambal',
    'finder.title': 'A match for your palate',
    'finder.description':
      'Choose your preferred heat and flavor profile. Recommendations use each variant’s listed characteristics.',
    'finder.heatLabel': 'Preferred heat level',
    'finder.heatGentle': 'Gentler',
    'finder.heatBalanced': 'Medium',
    'finder.heatStrong': 'Hotter',
    'finder.flavorLabel': 'Flavor profile (optional)',
    'finder.flavorAny': 'Any profile',
    'finder.recommendation': 'Recommended for you',
    'finder.detail': 'View details',
    'experience.eyebrow': 'The three-dimensional view',
    'experience.title': 'Turn, look closer,',
    'experience.titleAccent': 'choose your heat.',
    'experience.description':
      'Every jar has its own texture and character. Drag to turn the collection, use the keyboard to change variants, and pick the one that calls to you.',
    'experience.drag': 'Drag to turn',
    'experience.previous': 'Previous variant',
    'experience.next': 'Next variant',
    'experience.select': 'Choose a variant to view in 3D',
    'experience.detail': 'Discover this sambal',
    'experience.auto': 'Auto-turn',
    'experience.manual': 'Choose by hand',
    'experience.fallback': 'Photo view is available for this device.',
    'experience.3dHint': 'Labels and jar profiles are mapped onto the 3D form.',
    'experience.recipe': 'Tasting note',
    'experience.packaging': 'Packaging',
    'experience.cta': 'Choose this variant',
    'values.eyebrow': 'Why Dapur Laras',
    'values.title': 'From a small kitchen,',
    'values.titleAccent': 'with enormous care.',
    'values.description':
      'We focus on three simple things: honest flavour, protective packaging, and service that makes ordering feel easy.',
    'values.packagingTitle': 'Secure packaging',
    'values.packagingBody':
      'Every jar is wrapped in protective bubble wrap and nested in a carton so your sambal arrives the way it left our hands.',
    'values.protectionTitle': 'Extra protection',
    'values.protectionBody':
      'Additional cushioning is designed to reduce the risk of breakage and scratches in transit.',
    'values.careTitle': 'Carefully prepared',
    'values.careBody':
      'Orders are prepared one at a time and checked for quality before being packed and sent.',
    'values.flavorTitle': 'Authentic Nusantara flavour',
    'values.flavorBody':
      'Each variant is inspired by regional recipes and developed with considered ingredients and traditional technique.',
    'values.orderingTitle': 'Easy ordering',
    'values.orderingBody':
      'Choose your favourite variant, add it to the cart, then contact us to confirm its price and availability.',
    'values.note': 'We do not promise instant delivery. We pack thoughtfully and communicate honestly.',
    'serving.eyebrow': 'Serving inspiration',
    'serving.title': 'One spoonful,',
    'serving.titleAccent': 'endless occasions.',
    'serving.description':
      'Sambal is more than a side. It starts a conversation at the table, lifts a quick lunch, and becomes a souvenir that carries you back to a place.',
    'serving.breakfastTitle': 'Warm rice & eggs',
    'serving.breakfastBody': 'Sambal Ijo or Bajak turns breakfast into a wake-up for the senses.',
    'serving.breakfastTag': 'A warm morning',
    'serving.dinnerTitle': 'Grilled fish & rice',
    'serving.dinnerBody': 'Andaliman adds a citrus perfume to grilled fish; Roa brings a touch of smoke.',
    'serving.dinnerTag': 'Dinner table',
    'serving.sharingTitle': 'The shared table',
    'serving.sharingBody': 'Serve a few variants in small bowls and let everyone find a favourite.',
    'serving.sharingTag': 'Share the story',
    'serving.quote': 'Serve sambal like a condiment: at room temperature, with a clean spoon.',
    'packaging.eyebrow': 'Packaging & shipping',
    'packaging.title': 'Wrapped',
    'packaging.titleAccent': 'with care.',
    'packaging.body':
      'A glass jar, protective bubble wrap, cushioned layers, and a strong carton. We choose packaging that protects the sambal without hiding its beauty.',
    'packaging.stepOneTitle': 'Bubble-wrapped',
    'packaging.stepOneBody': 'Protects the jar from knocks while it travels.',
    'packaging.stepTwoTitle': 'Cushioned layers',
    'packaging.stepTwoBody': 'Help the jar stay in place inside the carton.',
    'packaging.stepThreeTitle': 'Protective carton',
    'packaging.stepThreeBody': 'Packed snugly to keep the jar upright in transit.',
    'packaging.imageAlt': 'Dapur Laras sambal packaging with protective wrapping',
    'packaging.note': 'Ask us about shipping and product availability before ordering.',
    'map.eyebrow': 'From Yogyakarta',
    'map.title': 'Location & ordering',
    'map.titleAccent': 'information.',
    'map.label': 'Dapur Laras area',
    'map.open': 'Open in Google Maps',
    'map.titleLabel': 'Dapur Laras in Yogyakarta',
    'map.iframeTitle': 'Dapur Laras area in Yogyakarta',
    'contact.eyebrow': 'Let’s connect',
    'contact.title': 'Ready to taste',
    'contact.titleAccent': 'Nusantara?',
    'contact.body':
      'Get in touch about stock, choosing a variant, or larger orders. We will help you find the sambal that suits you.',
    'contact.cta': 'Order via WhatsApp',
    'contact.ctaInstagram': 'Contact us on Instagram',
    'contact.ctaNote': 'Ask us about varieties, pricing, and delivery.',
    'contact.instagram': 'Instagram',
    'contact.hoursTitle': 'Opening hours',
    'contact.hoursBody': 'Monday–Saturday, 09.00–17.00 WIB. WhatsApp messages outside these hours are answered on the next working day.',
    'contact.addressTitle': 'Production area',
    'contact.addressBody': 'Yogyakarta. The full address is shared when your order is confirmed.',
    'footer.explore': 'Explore',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow our story',
    'footer.note': 'Made in the spirit of flavour, spice, and gathering.',
    'footer.rights': 'All rights reserved.',
    'footer.map': 'Location map',
    'footer.desc':
      'Artisanal sambal that brings the character of Indonesia’s regional kitchens to your table.',
    'product.origin': 'Regional origin',
    'product.heat': 'Heat level',
    'product.flavors': 'Flavour profile',
    'product.ingredients': 'Signature regional ingredients',
    'product.descriptionTitle': 'About this sambal',
    'product.storyTitle': 'From its kitchen',
    'product.servingTitle': 'Serving suggestions',
    'product.benefitsTitle': 'What makes it special',
    'product.packagingTitle': 'Packaging & weight',
    'product.packagingLabel': 'Packaging',
    'product.weightLabel': 'Net weight',
    'product.priceLabel': 'Price per jar',
    'product.priceNote': 'Price and availability are confirmed when you order.',
    'product.priceOnRequest': 'Contact us for pricing',
    'product.quantity': 'Quantity',
    'product.minus': 'Decrease quantity',
    'product.plus': 'Increase quantity',
    'product.add': 'Add to cart',
    'product.order': 'Order on WhatsApp',
    'product.orderInstagram': 'Ask on Instagram',
    'product.close': 'Close product details',
    'product.imageAlt': 'Jar of sambal',
    'cart.title': 'Your cart',
    'cart.eyebrow': 'Order summary',
    'cart.close': 'Close cart',
    'cart.emptyTitle': 'Your cart is empty',
    'cart.emptyBody': 'Explore the collection and choose the sambal that suits your taste.',
    'cart.browse': 'View collection',
    'cart.remove': 'Remove',
    'cart.subtotal': 'Subtotal',
    'cart.total': 'Total',
    'cart.priceNote': 'Price, availability, and shipping are confirmed before your order is processed.',
    'cart.checkout': 'Continue to WhatsApp',
    'cart.checkoutInstagram': 'Continue on Instagram',
    'cart.instagramNote': 'Mention the varieties and quantities in your message.',
    'cart.continue': 'Continue shopping',
    'cart.item': 'jar',
    'search.title': 'Search sambal',
    'search.placeholder': 'What are you in the mood to cook?',
    'search.empty': 'No matching variants. Try another keyword.',
    'search.titleResult': 'Search results',
    'search.suggestions': 'Suggestions',
    'search.close': 'Close search',
    'search.all': 'View all',
    'search.origin': 'Origin',
    'search.none': 'No results yet.',
    'common.id': 'Bahasa Indonesia',
    'common.en': 'English',
    'whatsapp.product': 'Hello Dapur Laras, I would like to order',
    'whatsapp.general': 'Hello Dapur Laras, I would like to ask about the Nusantara sambal collection.',
    'whatsapp.cartIntro': 'Hello Dapur Laras, I would like to order:',
    'whatsapp.cartOutro': 'Please confirm pricing, availability, and shipping.',
  },
}

interface LanguageContextValue {
  language: Language
  setLanguage: (next: Language) => void
  toggleLanguage: () => void
  t: (key: string) => string
  pick: (copy: { id: string; en: string }) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'id'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'id') return stored
    const params = new URLSearchParams(window.location.search)
    const queryLang = params.get('lang')
    if (queryLang === 'en' || queryLang === 'id') return queryLang
  } catch {
    /* storage might be unavailable */
  }
  return 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage might be unavailable */
    }
    document.documentElement.lang = next
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = dictionaries[language]['meta.title']
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', dictionaries[language]['meta.description'])
  }, [language])

  const value = useMemo<LanguageContextValue>(() => {
    const t = (key: string) => dictionaries[language][key] ?? dictionaries.id[key] ?? key
    return {
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === 'id' ? 'en' : 'id'),
      t,
      pick: (copy) => copy[language],
    }
  }, [language, setLanguage])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
