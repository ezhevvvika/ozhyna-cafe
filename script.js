// Сайт розроблено студенткою Вікторією Ляшук, група ФТБ 4-9
document.addEventListener('DOMContentLoaded', function() {
    const menuItems = [
        { 
            name: 'Еспресо', 
            description: 'Класичний чорний еспресо з насиченим смаком', 
            price: 45, 
            icon: 'fa-mug-saucer', 
            category: 'drink', 
            volume: '30 мл',
            image: 'https://images.pexels.com/photos/19257831/pexels-photo-19257831.jpeg'
        },
        { 
            name: 'Капучино', 
            description: 'Еспресо з ніжною молочною пінкою', 
            price: 75, 
            icon: 'fa-mug-hot', 
            category: 'drink', 
            volume: '200 мл',
            image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=300'
        },
        { 
            name: 'Лате', 
            description: 'М\'який кавовий напій з великою кількістю молока', 
            price: 85, 
            icon: 'fa-mug-saucer', 
            category: 'drink', 
            volume: '250 мл',
            image: 'https://images.pexels.com/photos/10267950/pexels-photo-10267950.jpeg'
        },
        { 
            name: 'Американо', 
            description: 'Еспресо, розбавлений гарячою водою', 
            price: 50, 
            icon: 'fa-mug-saucer', 
            category: 'drink', 
            volume: '150 мл',
            image: 'https://images.pexels.com/photos/19873647/pexels-photo-19873647.jpeg'
        },
        { 
            name: 'Круасан', 
            description: 'Листковий круасан з маслом', 
            price: 75, 
            icon: 'fa-croissant', 
            category: 'food',
            image: 'https://images.pexels.com/photos/15737808/pexels-photo-15737808.jpeg'
        },
        { 
            name: 'Чізкейк', 
            description: 'Ніжний сирний десерт з ягідним соусом', 
            price: 115, 
            icon: 'fa-cake-candles', 
            category: 'food',
            image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=300'
        },
        { 
            name: 'Сендвіч з індичкою', 
            description: 'Цільнозерновий хліб, індичка, овочі', 
            price: 125, 
            icon: 'fa-sandwich', 
            category: 'food',
            image: 'https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg?auto=compress&cs=tinysrgb&w=300'
        },
        { 
            name: 'Мафін шоколадний', 
            description: 'Вологий кекс із шматочками шоколаду', 
            price: 60, 
            icon: 'fa-cupcake', 
            category: 'food',
            image: 'https://images.pexels.com/photos/131899/pexels-photo-131899.jpeg'
        }
    ];

    const menuContainer = document.getElementById('menu-items');
    if (!menuContainer) return;

    function renderMenu() {
        menuContainer.innerHTML = '';
        menuItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            const volumeHtml = item.volume ? `<p class="menu-volume">${item.volume}</p>` : '';
            
            // Визначаємо, що показувати: зображення або іконку
            let imageHtml = '';
            if (item.image) {
                imageHtml = `<div class="menu-icon"><img src="${item.image}" alt="${item.name}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px;"></div>`;
            } else {
                imageHtml = `<div class="menu-icon"><i class="fas ${item.icon}"></i></div>`;
            }
            
            card.innerHTML = `
                ${imageHtml}
                <h3>${item.name}</h3>
                <p class="menu-description">${item.description}</p>
                ${volumeHtml}
                <p class="menu-price">${item.price} грн</p>
                <label for="qty-${index}">Кількість:</label>
                <input type="number" id="qty-${index}" min="0" value="0" class="qty-input">
            `;
            menuContainer.appendChild(card);
        });
    }

    renderMenu();

    const qtyInputs = document.querySelectorAll('.qty-input');
    const totalSpan = document.getElementById('total-amount');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');

    function calculateTotal() {
        let total = 0;
        qtyInputs.forEach((input, idx) => {
            const qty = parseInt(input.value) || 0;
            if (qty > 0) total += qty * menuItems[idx].price;
        });
        totalSpan.textContent = total.toFixed(2);
    }

    if (calculateBtn) calculateBtn.addEventListener('click', calculateTotal);
    if (resetBtn) resetBtn.addEventListener('click', function() {
        qtyInputs.forEach(input => input.value = 0);
        totalSpan.textContent = '0.00';
    });
});