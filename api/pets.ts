import { Pet } from "@/data/pets";
import apiClient from ".";

const getAllPets = async () => {
    const response = await apiClient.get('/pets');
    return response.data;
}

const getOnePet = async (id: string) => {
    const response = await apiClient.get(`/pets/${id}`);
    return response.data;
}

const addPet = async (pet: Pet) => {
    const response = await apiClient.post('/pets', pet);
    return response.data;
}
export { addPet, getAllPets, getOnePet };

