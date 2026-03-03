import API from "./axios";

export const getCategoryTree = async() => {
    const res = await API.get("category/tree") 
    return res
}