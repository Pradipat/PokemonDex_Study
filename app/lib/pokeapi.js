import axios from "axios";

export async function getPokemonList(limit = 24, offset = 0) {
    try{
        const res = await axios.get(
            `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
        );

        return res.data;
    } catch (error) {
        throw new Error(`Error fetching pokemon list: ${error}`);
    }
}

export async function getPokemonDetail(name) {
    try{
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);

    return res.data;
    } catch (error) {
        throw new Error(`Failed to fetch pokemon detail: ${name}`, error);
    }
}

export async function getTypeDetail(typeName) {
    try {
        const res = await axios.get(`https://pokeapi.co/api/v2/type/${typeName}`);
        return res.data;
    } catch (error) {
        console.error(`Failed to fetch type: ${typeName}`, error);
        return null;
    }
}