// 1
function isEmptyString(str) {
    return str === "";
}

// 2
function convertToGEL(usd, rate) {
    return usd * rate;
}

// 3
function getCountr(currency) {
    switch (currency) {
        case "USD":
            return "United States";
        case "EUR":
            return "European Union";
        case "GEL":
            return "Georgia";
        default:
            return "Unknown currency";
    }
}

// 4
function lowerCaseString(str2) {
    return str2.toLowerCase();
}

// 5
function filternumbers(numbers) {
    return numbers.filter(num => num > 100);
}
// 6
// couldn't find data.js for exercise 6

// 7
function findById(items, idItem) {
    return items.find(item => item.id === idItem);
}