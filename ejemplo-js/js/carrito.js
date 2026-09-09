const STORAGE_ID = "carrito";

let storage = Storages.localStorage;

if(!storage.isSet(STORAGE_ID)) {
    storage.set(STORAGE_ID, []);
}

console.log(storage);

function agregarJuegoACarrito(id) {
    if(!storage.get(STORAGE_ID).includes(id)) {
        let curr = storage.get(STORAGE_ID);
        curr.push(id);
        storage.set(STORAGE_ID, curr);

        return true;
    }

    return false;
}

function obtenerJuegosEnCarrito() {
    return storage.get(STORAGE_ID);
}