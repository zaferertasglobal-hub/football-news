const NEWS_API_KEY = 'e7edbba5a7bb49aa8499bb7376fc2a70'; // Kendi key'ini buraya koy!

document.addEventListener('DOMContentLoaded', () => {
    // Güncel futbol haberlerini çek (Türkçe kaynaklar + futbol)
    fetch(`https://newsapi.org/v2/everything?q=futbol OR "Süper Lig" OR Fenerbahçe OR Galatasaray OR Beşiktaş&language=tr&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`)
        .then(response => response.json())
        .then(data => {
            const haberler = data.articles.slice(0, 10); // İlk 10 haber

            // Manşet (en güncel haber)
            const mansetHaber = haberler[0];
            if (mansetHaber) {
                document.getElementById('manset-baslik').textContent = mansetHaber.title;
                document.getElementById('manset-ozet').textContent = mansetHaber.description || 'Detaylar için tıklayın';
                document.getElementById('manset-tarih').textContent = new Date(mansetHaber.publishedAt).toLocaleDateString('tr-TR') + ' • Haber';
                if (mansetHaber.urlToImage) {
                    document.querySelector('.hero').style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${mansetHaber.urlToImage}')`;
                }
            }

            // Diğer haberler
            const haberContainer = document.getElementById('haberler');
            haberContainer.innerHTML = '';

            haberler.slice(1).forEach((haber, index) => {
                const kart = document.createElement('div');
                kart.classList.add('haber-karti');
                kart.onclick = () => {
                    // Detay sayfasına yönlendir (parametrelerle)
                    localStorage.setItem('seciliHaber', JSON.stringify(haber));
                    window.location.href = 'haber-detay.html';
                };

                kart.innerHTML = `
                    <img src="${haber.urlToImage || 'images/default.jpg'}" alt="${haber.title}">
                    <div class="haber-icerik">
                        <div class="tarih-kategori">
                            <span>${new Date(haber.publishedAt).toLocaleDateString('tr-TR')}</span>
                            <span>${haber.source.name}</span>
                        </div>
                        <h2>${haber.title}</h2>
                        <p>${haber.description || 'Devamı için tıklayın...'}</p>
                        <a href="#" class="devam-oku">Devamını Oku →</a>
                    </div>
                `;

                haberContainer.appendChild(kart);
            });
        })
        .catch(err => {
            document.getElementById('haberler').innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:red;">Haberler yüklenirken hata oluştu! API key kontrol et.</p>';
            console.error(err);
        });
});