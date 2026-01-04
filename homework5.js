var services = {
    "стрижка": "60 грн",
    "гоління": "80 грн",
    "Миття голови": "100 грн"
};

services['Розбити скло'] = "200 грн";

services.price = function() {
    let total = 0;
    for (let key in this) {
        if (typeof this[key] !== 'function') {
            total += parseFloat(this[key]);
        }
    }
    return total;
};

services.minPrice = function() {
    let min = Infinity;
    for (let key in this) {
        if (typeof this[key] !== 'function') {
            let value = parseFloat(this[key]);
            if (value < min) {
                min = value;
            }
        }
    }
    return min;
};

services.maxPrice = function() {
    let max = 0;
    for (let key in this) {
        if (typeof this[key] !== 'function') {
            let value = parseFloat(this[key]);
            if (value > max) {
                max = value;
            }
        }
    }
    return max;
};

console.log(services.price());
console.log(services.minPrice());
console.log(services.maxPrice());