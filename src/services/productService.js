import { db } from "../firebase/config";
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

export const getProducts = async () => {
    const querySnapshot = await getDocs(productsCollection);

    const productsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));

    return productsData;
};

export const createProduct = async (product) => {
    const docRef = await addDoc(productsCollection, product);

    return {
        id: docRef.id,
        ...product,
    };
};

export const updateProduct = async (id, product) => {
    const productRef = doc(db, "products", id);

    await updateDoc(productRef, product);

    return {
        id,
        ...product,
    };
};

export const deleteProduct = async(id) => {
    const productRef = doc(db, "products", id);

    await deleteDoc(productRef);

    return id;

};