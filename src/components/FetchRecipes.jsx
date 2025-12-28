import { useEffect, useState } from "react";

const FetchRecipes = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      const response = await fetch("/recipes.json");
      const data = await response.json();
      setRecipes(data.recipes);
    };

    fetchRecipes();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Recipes</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recipes.map(item => (
          <div key={item.id} className="border rounded p-3">
            <img
              src={item.image}
              className="h-40 w-full object-cover"
            />
            <h2 className="font-semibold mt-2">{item.name}</h2>
            <p className="text-sm text-gray-600">{item.cuisine}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FetchRecipes;
