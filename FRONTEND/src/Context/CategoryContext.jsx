import { useEffect, useState } from "react";
import { getCategoryTree } from "../Services/category.service"
import {CategoryContext} from "../Context/CreatedContexts"



export const CategoryProvider = ({ children }) => {

    const [categoryTree, setCategoryTree] = useState([])

    useEffect(() => {

        const fetchCategotyTree = async () => {

            if (categoryTree.length > 0) return;

            try {
                const res = await getCategoryTree()
                setCategoryTree(res.data.tree)
            } catch (error) {
                console.error("Category fetch failed :- ", error)
            }
        }

        fetchCategotyTree()
    }, [categoryTree.length]);

    return (
        <CategoryContext.Provider value={{ categoryTree }}>
            {children}
        </CategoryContext.Provider>
    );

};

