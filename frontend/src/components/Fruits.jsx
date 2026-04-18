import React, { useEffect, useState } from 'react';
import api from "../api.js";
import AddFruitForm from './AddFruitForm';

const FruitList = () => {
  const [fruits, setFruits] = useState([]);

  // 1. Fetch logic isolated exactly how React wants it
  useEffect(() => {
    let ignore = false; // Prevents race conditions

    const fetchFruits = async () => {
      try {
        const response = await api.get('/fruits');
        // Only update state if the component hasn't unmounted
        if (!ignore) {
          setFruits(response.data.fruits);
        }
      } catch (error) {
        console.error("Error fetching fruits", error);
      }
    };

    fetchFruits();

    // Cleanup function
    return () => {
      ignore = true;
    };
  }, []); // Empty array, zero dependencies = ESLint is happy

  // 2. Add fruit updates the screen instantly without a second network request
  const addFruit = async (fruitName) => {
    try {
      const response = await api.post('/fruits', { name: fruitName });
      
      // Take the current list of fruits, and stick the new one at the end!
      setFruits((prevFruits) => [...prevFruits, response.data]);
    } catch (error) {
      console.error("Error adding fruit", error);
    }
  };

  return (
    <div>
      <h2>Fruits List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit.name}</li>
        ))}
      </ul>
      <AddFruitForm addFruit={addFruit} />
    </div>
  );
};

export default FruitList;