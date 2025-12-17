document.addEventListener('DOMContentLoaded', () => {
    fetchPricesWithKey();
});

async function fetchPricesWithKey() {
    // مفتاح API الذي قدمته
    const apiKey = '2e021db842bd437eafa8a5e98a7874e3'; 

    const url = 'pro-api.coinmarketcap.com';

    try {
        // نستخدم بروكسي (وسيط) لحل مشكلة قيود المتصفح (CORS) عند التشغيل المحلي
        const proxyUrl = 'corsproxy.io?' + encodeURIComponent(url);

        const response = await fetch(proxyUrl, {
            method: 'GET',
            headers: {
                'X-CMC_PRO_API_KEY': apiKey,
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            // رسالة خطأ توضيحية للمستخدم
            throw new Error('فشل جلب البيانات: تأكد من صحة مفتاح الـ API أو اتصل بالإنترنت.');
        }

        const data = await response.json();
        
        displayData(data.data);

    } catch (error) {
        console.error("Error:", error);
        document.querySelector('.loading').textContent = 'حدث خطأ. الرجاء التأكد من مفتاح الـ API والاتصال بالإنترنت.';
    }
}

// دالة العرض (هي نفسها)
function displayData(coins) {
    const tbody = document.getElementById('cryptoBody');
    const loading = document.querySelector('.loading');
    const table = document.getElementById('cryptoTable');
    tbody.innerHTML = '';

    coins.forEach(coin => {
        const row = document.createElement('tr');
        // تنسيق الأرقام
        const price = parseFloat(coin.quote.USD.price).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
        const change = coin.quote.USD.percent_change_24h.toFixed(2);
        const changeClass = change >= 0 ? 'positive' : 'negative';
        const marketCap = parseInt(coin.quote.USD.market_cap).toLocaleString();

        row.innerHTML = `
            <td><strong>${coin.name}</strong> (${coin.symbol})</td>
            <td>${price}</td>
            <td class="price-change ${changeClass}">${change}%</td>
            <td>$${marketCap}</td>
        `;
        tbody.appendChild(row);
    });

    loading.style.display = 'none';
    table.style.display = 'table';
}