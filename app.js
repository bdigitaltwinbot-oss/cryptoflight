// Mock flight data generator
const generateFlights = (source, destination, month) => {
    const airlines = ['Turkish Airlines', 'Emirates', 'Qatar Airways', 'Etihad', 'Lufthansa'];
    const flights = [];
    
    // Generate 3-5 flight options with random prices
    const numFlights = Math.floor(Math.random() * 3) + 3;
    
    for (let i = 0; i < numFlights; i++) {
        const basePrice = Math.floor(Math.random() * 800) + 400; // $400-$1200
        const airline = airlines[Math.floor(Math.random() * airlines.length)];
        const duration = Math.floor(Math.random() * 10) + 8; // 8-18 hours
        const stops = Math.floor(Math.random() * 2) + 1; // 1-2 stops
        
        flights.push({
            id: i + 1,
            airline: airline,
            from: source.toUpperCase(),
            to: destination.toUpperCase(),
            price: basePrice,
            cryptoPrices: {
                BTC: (basePrice / 65000).toFixed(5),
                ETH: (basePrice / 3500).toFixed(4),
                USDT: basePrice.toFixed(2)
            },
            duration: duration + 'h',
            stops: stops === 1 ? '1 Stop' : '2 Stops',
            month: month
        });
    }
    
    // Sort by price (cheapest first)
    return flights.sort((a, b) => a.price - b.price);
};

// Search flights function
function searchFlights() {
    const source = document.getElementById('source').value;
    const destination = document.getElementById('destination').value;
    const month = document.getElementById('month').value;
    
    // Validation
    if (!source || !destination || !month) {
        alert('Please fill in all fields!');
        return;
    }
    
    // Show loading
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('results').classList.add('hidden');
    
    // Simulate API delay
    setTimeout(() => {
        const flights = generateFlights(source, destination, month);
        displayFlights(flights);
        
        document.getElementById('loading').classList.add('hidden');
        document.getElementById('results').classList.remove('hidden');
    }, 2000);
}

// Display flights
function displayFlights(flights) {
    const container = document.getElementById('flights-list');
    container.innerHTML = '';
    
    flights.forEach((flight, index) => {
        const isCheapest = index === 0;
        const card = document.createElement('div');
        card.className = 'flight-card';
        card.innerHTML = `
            <div class="flight-info">
                <h3>${isCheapest ? '⭐ BEST PRICE: ' : ''}${flight.airline}</h3>
                <p>✈️ ${flight.from} → ${flight.to}</p>
                <p>⏱️ ${flight.duration} • 🛑 ${flight.stops} • 📅 ${flight.month}</p>
            </div>
            <div class="flight-price">
                <div class="price">$${flight.price}</div>
                <div class="crypto-price">₿ ${flight.cryptoPrices.BTC} BTC</div>
                <button onclick="openBooking(${flight.id})" class="book-btn">Book Now</button>
            </div>
        `;
        container.appendChild(card);
    });
    
    // Store flights for booking reference
    window.currentFlights = flights;
}

// Open booking modal
function openBooking(flightId) {
    const flight = window.currentFlights.find(f => f.id === flightId);
    if (!flight) return;
    
    window.selectedFlight = flight;
    
    const modal = document.getElementById('bookingModal');
    const flightInfo = document.getElementById('selected-flight');
    
    flightInfo.innerHTML = `
        <div style="background: #f5f5f5; padding: 15px; border-radius: 10px; margin-bottom: 20px;">
            <h3>${flight.airline}</h3>
            <p><strong>Route:</strong> ${flight.from} → ${flight.to}</p>
            <p><strong>Price:</strong> $${flight.price}</p>
            <p><strong>Duration:</strong> ${flight.duration} • ${flight.stops}</p>
        </div>
    `;
    
    document.getElementById('payment-status').innerHTML = '';
    modal.classList.remove('hidden');
}

// Close modal
function closeModal() {
    document.getElementById('bookingModal').classList.add('hidden');
}

// Crypto payment function
function payWithCrypto(crypto) {
    const flight = window.selectedFlight;
    const amount = flight.cryptoPrices[crypto];
    const statusDiv = document.getElementById('payment-status');
    
    // Show processing
    statusDiv.innerHTML = `
        <div class="processing">
            <p>⏳ Processing ${crypto} payment...</p>
            <p>Amount: ${amount} ${crypto}</p>
            <p>Generating wallet address...</p>
        </div>
    `;
    
    // Simulate payment processing
    setTimeout(() => {
        // Generate fake wallet address
        const walletAddress = generateWalletAddress(crypto);
        
        statusDiv.innerHTML = `
            <div class="processing">
                <p>📋 Send ${amount} ${crypto} to:</p>
                <p style="font-family: monospace; background: #f0f0f0; padding: 10px; border-radius: 5px; word-break: break-all;">
                    ${walletAddress}
                </p>
                <p>⏳ Waiting for confirmation...</p>
            </div>
        `;
        
        // Simulate confirmation after 3 seconds
        setTimeout(() => {
            const confirmations = Math.floor(Math.random() * 3) + 2;
            statusDiv.innerHTML = `
                <div class="success">
                    <p>✅ Payment Confirmed!</p>
                    <p>${confirmations} confirmations received</p>
                    <p><strong>Booking Reference:</strong> CF${Date.now()}</p>
                    <p style="margin-top: 10px;">📧 E-ticket will be sent to your email</p>
                </div>
            `;
            
            // Close modal after 5 seconds
            setTimeout(() => {
                closeModal();
                alert('🎉 Booking confirmed! Check your email for e-ticket.');
            }, 5000);
        }, 3000);
    }, 2000);
}

// Generate fake wallet address
function generateWalletAddress(crypto) {
    const chars = '0123456789abcdef';
    let address = '';
    
    if (crypto === 'BTC') {
        address = 'bc1q';
        for (let i = 0; i < 38; i++) {
            address += chars[Math.floor(Math.random() * chars.length)];
        }
    } else if (crypto === 'ETH') {
        address = '0x';
        for (let i = 0; i < 40; i++) {
            address += chars[Math.floor(Math.random() * chars.length)];
        }
    } else {
        address = 'T';
        for (let i = 0; i < 33; i++) {
            address += chars[Math.floor(Math.random() * chars.length)];
        }
    }
    
    return address;
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeModal();
    }
}

console.log('✈️ CryptoFlight app loaded!');
