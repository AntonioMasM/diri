const items = {
    p1: {
        id: 'p1',
        name: 'Producto 1',
        price: 35,
    },
    p2: {
        id: 'p2',
        name: 'Producto 2',
        price: 25,
    },
    p3: {
        id: 'p3',
        name: 'Producto 3',
        price: 45,
    },
    p4: {
        id: 'p4',
        name: 'Producto 4',
        price: 15,
    }
}

export function getItems() {
    return Object.values(items);
}

export function getItem(id) {
    return Object.prototype.hasOwnProperty.call(items, id) ? items[id] : null;
}