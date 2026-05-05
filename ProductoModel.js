const db = require('./firebaseConfig');
const collection = db.collection('productos');

const ProductoModel = {
    listar: async () => {
        const snapshot = await collection.get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },
    crear: async (data) => {
        const docRef = await collection.add(data);
        return { id: docRef.id, ...data };
    },
    actualizar: async (id, data) => {
        await collection.doc(id).update(data);
        return { id, ...data };
    },
    eliminar: async (id) => {
        await collection.doc(id).delete();
        return true;
    }
};

module.exports = ProductoModel;