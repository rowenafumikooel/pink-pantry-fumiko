document.addEventListener('DOMContentLoaded', () => {

    // 1. Ambil elemen
    const recipeSelect = document.getElementById('recipe-select');
    const recipeDisplay = document.getElementById('recipe-display');
    const recipeLinks = document.querySelectorAll('.recipe-link'); // Ambil semua link resep sidebar

    // 2. Data Resep (LENGKAP)
    const recipes = {
        // --- 9 RESEP LAMA DARI DROPDOWN ---
        'mochi-strawberry': {
            name: "Mochi Strawberry Kenyal",
            image: "images/mochi.jpg",
            ingredients: [
                "100g Tepung Ketan",
                "30g Gula Pasir",
                "150ml Air",
                "1 sdm Minyak Sayur",
                "Tepung Maizena sangrai (untuk baluran)",
                "Strawberry segar",
                "Whipping cream (opsional, untuk isian)"
            ],
            steps: [
                "Campur tepung ketan, gula, dan air. Aduk rata jangan sampai bergerindil.",
                "Tambahkan minyak sayur, aduk lagi. Saring jika perlu.",
                "Kukus adonan selama 20-25 menit hingga matang.",
                "Selagi panas, uleni adonan sebentar (gunakan sarung tangan anti panas) hingga kalis.",
                "Giling adonan di atas talenan yang sudah ditaburi maizena sangrai. Potong bulat.",
                "Isi dengan strawberry (dan whipping cream), lalu bulatkan kembali.",
                "Baluri seluruh permukaan mochi dengan maizena sangrai."
            ]
        },
        'pisang-goreng': {
            name: "Pisang Goreng Kriuk",
            image: "images/pisang-goreng.jpg",
            ingredients: [
                "5 buah Pisang Raja (atau kepok)",
                "100g Tepung Terigu",
                "50g Tepung Beras",
                "1 sdm Tepung Maizena",
                "2 sdm Gula Pasir",
                "1/2 sdt Garam",
                "1/2 sdt Vanili bubuk",
                "200ml Air es",
                "Minyak untuk menggoreng"
            ],
            steps: [
                "Potong pisang secara memanjang (model kipas) atau sesuai selera.",
                "Campur semua bahan kering: tepung terigu, tepung beras, maizena, gula, garam, dan vanili.",
                "Tuang air es sedikit demi sedikit ke dalam campuran tepung sambil diaduk hingga mendapat kekentalan yang pas (tidak terlalu encer).",
                "Celupkan pisang ke dalam adonan basah hingga terbalut rata.",
                "Panaskan minyak. Goreng pisang dengan api sedang hingga berwarna kuning keemasan dan kriuk.",
                "Angkat dan tiriskan."
            ]
        },
        'cireng-ayam': {
            name: "Cireng Ayam Suwir",
            image: "images/cireng-ayam.jpg",
            ingredients: [
                "Bahan Biang: 50g Tepung Tapioka, 150ml Air, 2 siung Bawang Putih (haluskan), Garam & Kaldu bubuk secukupnya.",
                "Bahan Kering: 150g Tepung Tapioka.",
                "Bahan Isian: 200g Dada Ayam (rebus, suwir), Bawang Merah, Bawang Putih, Cabai Rawit (sesuai selera), Daun Bawang, Gula, Garam."
            ],
            steps: [
                "Isian: Tumis bumbu halus (bawang, cabai) hingga wangi. Masukkan ayam suwir, tambahkan gula, garam, dan sedikit air. Masak hingga air menyusut. Tambahkan daun bawang. Sisihkan.",
                "Biang: Campur semua bahan biang dalam panci. Masak dengan api kecil sambil terus diaduk hingga mengental seperti lem. Matikan api.",
                "Selagi biang panas, tuang ke dalam wadah berisi bahan kering (150g tapioka). Uleni ringan (jangan terlalu kuat agar tidak alot) hingga tercampur.",
                "Ambil sedikit adonan, pipihkan, beri isian ayam suwir, lalu tutup dan bentuk (misal: bentuk pastel).",
                "Goreng cireng dalam minyak yang tidak terlalu panas hingga matang. Cireng siap disajikan."
            ]
        },
        'nasi-goreng': {
            name: "Nasi Goreng Ala Restoran",
            image: "images/nasi-goreng.jpg",
            ingredients: [
                "1 piring Nasi putih (dingin/sisa semalam)",
                "1 butir Telur",
                "2 siung Bawang Merah, 1 siung Bawang Putih (cincang)",
                "Kecap Manis (sesuai selera)",
                "Saus Tiram (opsional)",
                "Garam, Lada, Kaldu bubuk",
                "Topping: Sosis/Bakso/Ayam suwir",
                "Minyak/Margarin"
            ],
            steps: [
                "Panaskan minyak/margarin. Tumis bawang merah dan bawang putih hingga harum.",
                "Masukkan topping (sosis/bakso), masak sebentar. Pinggirkan di sisi wajan.",
                "Masukkan telur, buat orak-arik.",
                "Masukkan nasi putih. Aduk cepat dengan api besar.",
                "Tambahkan kecap manis, saus tiram, garam, lada, dan kaldu bubuk. Aduk rata.",
                "Masak hingga nasi sedikit 'gosong' di beberapa bagian untuk aroma 'smoky' ala restoran.",
                "Koreksi rasa, angkat dan sajikan."
            ]
        },
        'crepes': {
            name: "Crepes Renyah",
            image: "images/crepes.jpg",
            ingredients: [
                "100g Tepung Terigu",
                "2 sdm Tepung Maizena (agar renyah)",
                "3 sdm Gula Pasir",
                "1 butir Telur",
                "250ml Susu Cair",
                "1 sdm Margarin (cairkan)",
                "Sejumput Garam",
                "Topping: Coklat meses, keju, pisang, selai"
            ],
            steps: [
                "Kocok telur dan gula hingga gula larut.",
                "Masukkan tepung terigu, maizena, dan garam. Aduk rata.",
                "Tuang susu cair sedikit demi sedikit sambil diaduk agar tidak bergerindil.",
                "Masukkan margarin cair, aduk hingga adonan licin. Saring jika perlu.",
                "Panaskan teflon anti lengket dengan api kecil (tidak perlu dioles minyak jika teflon bagus).",
                "Tuang 1 sendok sayur adonan, ratakan dengan cara memutar teflon hingga tipis.",
                "Masak hingga pinggirannya mengering. Beri topping di satu sisi.",
                "Lipat crepes menjadi setengah lingkaran, lalu lipat lagi menjadi seperempat. Angkat."
            ]
        },
        'cinnamon-roll': {
            name: "Cinnamon Roll",
            image: "images/cinnamon-roll.jpg",
            ingredients: [
                "Adonan Roti: 250g Tepung Terigu Protein Tinggi, 3 sdm Gula, 1 sdt Ragi Instan, 1 butir Telur, 120ml Susu Hangat, 30g Mentega.",
                "Isian: 50g Gula Palem, 1 sdm Bubuk Kayu Manis, 30g Mentega (suhu ruang)."
            ],
            steps: [
                "Roti: Aktifkan ragi dengan susu hangat dan sedikit gula. Tunggu 5-10 menit hingga berbusa.",
                "Campur tepung, sisa gula, dan telur. Masukkan campuran ragi. Uleni setengah kalis.",
                "Masukkan mentega. Uleni hingga kalis elastis (sekitar 15 menit).",
                "Diamkan adonan (proofing) selama 1 jam hingga mengembang 2x lipat.",
                "Kempiskan adonan, giling membentuk persegi panjang.",
                "Olesi permukaan dengan mentega untuk isian, taburi campuran gula palem dan kayu manis.",
                "Gulung adonan, lalu potong-potong (sekitar 8 bagian).",
                "Susun di loyang, proofing lagi 30 menit. Panggang di oven 180°C selama 20-25 menit."
            ]
        },
        'dimsum-keju': {
            name: "Dimsum Keju Lumer",
            image: "images/dimsum-keju.jpg",
            ingredients: [
                "250g Daging Ayam Giling",
                "100g Udang Cincang (opsional)",
                "3 sdm Tepung Tapioka",
                "1 butir Putih Telur",
                "1 sdm Saus Tiram",
                "1 sdt Minyak Wijen",
                "Garam, Gula, Lada",
                "Kulit Dimsum/Siomay",
                "Keju Mozzarella/Cheddar (potong dadu)"
            ],
            steps: [
                "Dalam wadah, campur ayam, udang, tapioka, putih telur, saus tiram, minyak wijen, garam, gula, dan lada. Aduk rata.",
                "Ambil selembar kulit dimsum. Beri 1 sdm adonan isi di tengahnya.",
                "Selipkan 1 potong dadu keju di tengah adonan.",
                "Lipat dan rapatkan kulit dimsum (bentuk bebas, bisa seperti siomay).",
                "Kukus dimsum di atas kukusan yang sudah dipanaskan (alasi dengan minyak/kertas roti) selama 15-20 menit.",
                "Sajikan dengan saus sambal."
            ]
        },
        'sate-ayam': {
            name: "Sate Ayam Bumbu Kacang",
            image: "images/sate-ayam.jpg",
            ingredients: [
                "300g Daging Ayam (potong dadu)",
                "Tusuk Sate",
                "Kecap Manis (untuk olesan)",
                "Bumbu Kacang: 150g Kacang Tanah (goreng), 3 siung Bawang Putih, 4 siung Bawang Merah, 2 buah Kemiri, Cabai (opsional), 3 sdm Kecap Manis, Gula Merah, Garam, Air."
            ],
            steps: [
                "Tusuk daging ayam ke tusukan sate. Sisihkan.",
                "Bumbu Kacang: Haluskan semua bahan bumbu (kacang, bawang, kemiri, cabai).",
                "Tumis bumbu halus hingga wangi. Masukkan air, kecap manis, gula merah, dan garam. Masak hingga mengental dan mengeluarkan minyak. Koreksi rasa.",
                "Ambil 3-4 sdm bumbu kacang, campur dengan kecap manis untuk bahan olesan.",
                "Olesi sate dengan bumbu olesan.",
                "Bakar sate di atas panggangan (teflon/bara) sambil dibolak-balik dan dioles sisa bumbu hingga matang.",
                "Sajikan sate ayam dengan siraman bumbu kacang, kecap manis, dan irisan bawang merah."
            ]
        },
        'tteokbokki': {
            name: "Tteokbokki Pedas Manis",
            image: "images/tteokbokki.jpg",
            ingredients: [
                "200g Tteok (Kue Beras Korea), rebus sebentar",
                "Odeng (Eomuk) / Fish cake (opsional)",
                "Saus: 2 sdm Gochujang (pasta cabai korea)",
                "1 sdm Gochugaru (bubuk cabai korea)",
                "1 sdm Kecap Asin",
                "2 sdm Gula Pasir (atau sirup jagung)",
                "300ml Kaldu Ikan Teri (atau air)",
                "Daun Bawang (iris)"
            ],
            steps: [
                "Dalam panci, campur semua bahan saus (gochujang, gochugaru, kecap asin, gula) dengan kaldu/air.",
                "Masak saus hingga mendidih.",
                "Masukkan tteok dan odeng yang sudah dipotong.",
                "Masak dengan api sedang-kecil sambil sesekali diaduk hingga saus mengental dan tteok menjadi kenyal.",
                "Masukkan irisan daun bawang. Aduk sebentar.",
                "Angkat dan sajikan selagi panas."
            ]
        },

        // --- 11 RESEP BARU DARI SIDEBAR ---
        'ayam-lengkuas': {
            name: "Ayam Goreng Lengkuas",
            image: "images/ayam-goreng-lengkuas.jpg",
            ingredients: ["1 ekor Ayam (potong 12)", "300g Lengkuas (parut)", "Bumbu Halus: Bawang, Kunyit, Ketumbar", "Daun Salam, Sereh", "Garam & Gula"],
            steps: ["Ungkep ayam dengan bumbu halus, lengkuas parut, daun salam, dan sereh.", "Masak hingga ayam empuk dan air menyusut.", "Pisahkan ayam dan bumbu lengkuas.", "Goreng ayam hingga keemasan. Angkat.", "Goreng sisa bumbu lengkuas (serundeng) hingga kering dan renyah. Tiriskan.", "Sajikan ayam goreng dengan taburan serundeng lengkuas."]
        },
        'risol-mayo': {
            name: "Risol Mayo Lumer",
            image: "images/risol-mayo.jpg",
            ingredients: ["Kulit Lumpia", "Smoked Beef", "Telur Rebus (potong-potong)", "Mayonnaise", "Saus Sambal", "Tepung Terigu (untuk pencelup)", "Tepung Panir"],
            steps: ["Ambil selembar kulit lumpia.", "Isi dengan smoked beef, potongan telur rebus, mayonnaise, dan sedikit saus sambal.", "Lipat seperti amplop dan gulung. Rekatkan ujungnya dengan adonan terigu.", "Celupkan ke adonan terigu basah, lalu gulingkan ke tepung panir.", "Goreng dalam minyak panas hingga keemasan."]
        },
        'tahu-walik': {
            name: "Tahu Walik Aci Pedas",
            image: "images/tahu-walik.jpg",
            ingredients: ["10 buah Tahu Pong (belah 2, balik)", "Isian: 100g Tepung Tapioka, 50g Tepung Terigu", "Bumbu: Bawang Putih, Daun Bawang, Cabai Rawit (iris), Garam, Kaldu Bubuk", "Air Panas"],
            steps: ["Buat isian: Campur tapioka, terigu, dan semua bumbu. Siram air panas sedikit demi sedikit, aduk hingga kental.", "Ambil tahu yang sudah dibalik, isi bagian dalamnya dengan adonan aci.", "Kukus sebentar (5-10 menit) agar aci matang (opsional).", "Goreng dalam minyak panas hingga bagian luar tahu kering dan aci matang."]
        },
        'bakwan-jagung': {
            name: "Bakwan Jagung Kriuk",
            image: "images/bakwan-jagung.jpg",
            ingredients: ["2 buah Jagung Manis (pipil)", "100g Tepung Terigu", "1 sdm Tepung Beras", "Daun Bawang, Seledri", "Bumbu Halus: Bawang Merah, Bawang Putih, Kencur sedikit", "Garam, Kaldu Bubuk, Air"],
            steps: ["Ulek kasar sebagian jagung, biarkan sebagian utuh.", "Campur jagung dengan bumbu halus, irisan daun bawang, terigu, dan tepung beras.", "Tambahkan air sedikit demi sedikit hingga adonan kental.", "Goreng per sendok sayur dalam minyak panas dan banyak hingga renyah keemasan."]
        },
        'martabak-mini': {
            name: "Martabak Mini Manis",
            image: "images/martabak-mini.jpg",
            ingredients: ["Adonan: Terigu, Gula, Telur, Ragi, Susu Cair, Baking Powder", "Topping: Meses, Keju Parut, Kacang, Susu Kental Manis", "Margarin"],
            steps: ["Campur semua bahan adonan, diamkan 1 jam.", "Panaskan cetakan martabak mini, oles tipis margarin.", "Tuang adonan, tunggu hingga berlubang-lubang, taburi sedikit gula.", "Tutup cetakan, masak dengan api kecil hingga matang.", "Angkat, oles margarin selagi panas, beri topping sesuai selera."]
        },
        'seblak-ceker': {
            name: "Seblak Ceker Mercon",
            image: "images/seblak-ceker.jpg",
            ingredients: ["Kerupuk Aci (rendam air)", "Ceker Ayam (rebus hingga empuk)", "Bakso, Sosis", "Telur", "Bumbu Halus: Bawang Putih, Kencur, Cabai Rawit Merah (banyak)", "Garam, Gula, Kaldu Bubuk", "Air Kaldu Ceker"],
            steps: ["Tumis bumbu halus hingga sangat wangi (kencur dan cabai harus matang).", "Pinggirkan bumbu, masukkan telur, buat orak-arik.", "Masukkan ceker, bakso, dan sosis. Aduk rata.", "Tuang air kaldu ceker. Masak hingga mendidih.", "Masukkan kerupuk yang sudah direndam. Bumbui dengan garam, gula, kaldu.", "Masak hingga kerupuk kenyal dan kuah mengental."]
        },
        'bolu-pandan': {
            name: "Bolu Pandan Santan",
            image: "images/bolu.jpg",
            ingredients: ["4 butir Telur", "150g Gula", "1 sdt SP/Ovalet", "150g Tepung Terigu", "65ml Santan Instan", "100ml Minyak Goreng", "Pasta Pandan secukupnya"],
            steps: ["Kocok telur, gula, dan SP dengan mixer kecepatan tinggi hingga kental berjejak.", "Turunkan kecepatan, masukkan terigu sedikit demi sedikit.", "Matikan mixer. Masukkan santan, minyak, dan pasta pandan. Aduk balik dengan spatula hingga homogen.", "Tuang ke loyang yang sudah dioles margarin dan ditaburi tepung.", "Panggang/kukus hingga matang (tes tusuk)."]
        },
        'nastar-keju': {
            name: "Nastar Keju Premium",
            image: "images/nastar.jpg",
            ingredients: ["Adonan: Butter, Margarin, Gula Halus, Kuning Telur, Terigu, Maizena, Susu Bubuk, Keju Edam/Parut", "Isian: Selai Nanas", "Olesan: Kuning Telur, Minyak, Susu Kental Manis"],
            steps: ["Kocok butter, margarin, gula, dan kuning telur sebentar saja (asal rata).", "Masukkan keju parut, aduk.", "Masukkan campuran tepung (terigu, maizena, susu bubuk) yang sudah diayak. Aduk rata.", "Ambil sedikit adonan, pipihkan, isi dengan selai nanas, bulatkan.", "Susun di loyang. Panggang setengah matang, keluarkan, oles dengan bahan olesan.", "Panggang lagi hingga matang keemasan."]
        },
        'brownies-fudgy': {
            name: "Brownies Coklat Fudgy",
            image: "images/brownies.jpg",
            ingredients: ["150g Dark Chocolate (DCC)", "50g Butter/Margarin", "40ml Minyak", "2 butir Telur", "150g Gula (blender halus)", "100g Tepung Terigu", "30g Coklat Bubuk", "Topping: Chocochips, Almond"],
            steps: ["Lelehkan DCC, butter, dan minyak (tim). Dinginkan.", "Kocok telur dan gula (pakai whisk) hingga gula larut.", "Masukkan lelehan coklat, aduk rata.", "Masukkan campuran terigu dan coklat bubuk (sambil diayak). Aduk asal rata (jangan overmix).", "Tuang ke loyang 20x20. Beri topping.", "Panggang di oven 180°C selama 25-30 menit (shiny crust akan keluar)."]
        },
        'kue-lapis': {
            name: "Kue Lapis Tepung Beras",
            image: "images/kue-lapis.jpg",
            ingredients: ["Bahan A: Santan, Gula, Daun Pandan (rebus, dinginkan)", "Bahan B: Tepung Beras, Tepung Tapioka, Garam", "Pewarna (misal: pasta pandan dan putih)"],
            steps: ["Campur Bahan B. Tuang Bahan A (cairan santan) sedikit demi sedikit sambil diaduk hingga licin (saring).", "Bagi adonan jadi 2. Satu beri pasta pandan, satu biarkan putih.", "Panaskan kukusan. Oles loyang dengan minyak.", "Tuang 1 sendok sayur adonan hijau, kukus 5 menit.", "Tuang 1 sendok sayur adonan putih, kukus 5 menit.", "Ulangi terus hingga adonan habis. Kukus lapisan terakhir selama 20 menit."]
        },
        'putri-salju': {
            name: "Putri Salju Lumer",
            image: "images/putri-salju.jpg",
            ingredients: ["Adonan: Butter, Margarin, Gula Halus, Kuning Telur, Terigu, Maizena, Susu Bubuk", "Opsional: Kacang Mede/Almond bubuk", "Taburan: Gula Donat (dingin), Gula Halus"],
            steps: ["Kocok butter, margarin, gula, dan kuning telur sebentar saja.", "Masukkan (jika pakai) kacang bubuk.", "Masukkan campuran tepung (terigu, maizena, susu bubuk). Aduk rata.", "Cetak adonan (biasanya bentuk bulan sabit).", "Panggang di oven hingga matang (jangan sampai coklat, tetap pucat).", "Selagi masih panas, gulingkan ke gula halus biasa. Biarkan dingin.", "Setelah dingin, gulingkan lagi ke Gula Donat (gula dingin) agar menempel sempurna."]
        }
    };

    // 3. Fungsi untuk menampilkan resep
    function displayRecipe(recipeKey) {
        
        const recipe = recipes[recipeKey];
        recipeDisplay.classList.remove('visible');

        if (recipe) {
            const recipeName = recipe.name;
            const ingredientsHtml = recipe.ingredients
                .map(item => `<li>${item}</li>`)
                .join('');
            const stepsHtml = recipe.steps
                .map(item => `<li>${item}</li>`)
                .join('');

            recipeDisplay.innerHTML = `
                <img src="${recipe.image}" alt="Gambar ${recipeName}" class="recipe-image">
                <h3>Bahan-Bahan:</h3>
                <ul>${ingredientsHtml}</ul>
                <h3>Cara Membuat:</h3>
                <ol>${stepsHtml}</ol>
            `;

            setTimeout(() => {
                recipeDisplay.classList.add('visible');
            }, 50);

        } else {
            recipeDisplay.innerHTML = '';
        }
    }

    // 4. Event Listener untuk Dropdown
    recipeSelect.addEventListener('change', () => {
        displayRecipe(recipeSelect.value);
    });

    // 5. Event Listener untuk link di Sidebar
    recipeLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Mencegah link '#' pindah halaman
            const key = link.dataset.key;
            displayRecipe(key);

            // Setel dropdown ke 'pilih resep' agar tidak bingung
            recipeSelect.value = "";

            // Scroll ke atas
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

});