import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";

const categoriesData = [
  {
    name: "Action",
    image:
      "https://i.pinimg.com/736x/ab/ac/13/abac13ba982235dff0e599e930308bf1.jpg",
    color: "bg-orange-500",
  },
  {
    name: "Drama",
    image:
      "https://i.pinimg.com/736x/63/4b/4b/634b4bac90e5cefb96fefec4edd8b0ad.jpg",
    color: "bg-purple-400",
  },
  {
    name: "Romance",
    image:
      "https://i.pinimg.com/736x/f5/60/3d/f5603d2c5319b31178a24e2c457a5807.jpg",
    color: "bg-green-500",
  },
  {
    name: "Thriller",
    image:
      "https://i.pinimg.com/736x/23/9a/f2/239af2ee887d359da9b41626bad55835.jpg",
    color: "bg-blue-500",
  },
  {
    name: "Western",
    image:
      "https://i.pinimg.com/736x/5c/07/b2/5c07b2c6fa31578682ba0d83f6cbce94.jpg",
    color: "bg-yellow-700",
  },
  {
    name: "Horror",
    image:
      "https://i.pinimg.com/736x/68/ff/47/68ff47223132954b22aa2667550de37b.jpg",
    color: "bg-red-700",
  },
  {
    name: "Fantasy",
    image:
      "https://i.pinimg.com/736x/42/fa/1e/42fa1e9cfed7d47912b2bdc8759b92de.jpg",
    color: "bg-pink-500",
  },
  {
    name: "Music",
    image:
      "https://i.pinimg.com/736x/b2/09/de/b209dec7f2257e89e42f7ca97e76796e.jpg",
    color: "bg-indigo-500",
  },
  {
    name: "Fiction",
    image:
      "https://i.pinimg.com/736x/06/4f/3b/064f3bd3a50ada9f52eb265eb7bf214d.jpg",
    color: "bg-lime-500",
  },
];

function Categories() {
  const navigate = useNavigate();

  const setCategories = useStore(
    (state) => state.setCategories
  );

  const [selected, setSelected] = useState([]);

  const toggleCategory = (category) => {
    if (selected.includes(category)) {
      setSelected(
        selected.filter((item) => item !== category)
      );
    } else {
      setSelected([...selected, category]);
    }
  };

  const handleNext = () => {
    if (selected.length < 3) {
      alert("Select at least 3 categories");
      return;
    }

    setCategories(selected);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-black text-white px-16 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 gap-20">

        {/* LEFT */}
        <div className="flex flex-col justify-center">
          <h2 className="text-green-400 text-5xl font-bold mb-8">
            Super App
          </h2>

          <h1 className="text-[72px] font-bold leading-[84px] mb-10">
            Choose your
            <br />
            entertainment
            <br />
            category
          </h1>

          <div className="flex flex-wrap gap-3 mb-6">
            {selected.map((item) => (
              <div
                key={item}
                className="bg-green-600 px-4 py-2 rounded-full flex items-center gap-2"
              >
                {item}
                <button
                  onClick={() => toggleCategory(item)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {selected.length < 3 && (
            <p className="text-red-500">
              Minimum 3 category required
            </p>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex flex-col">

          <div className="grid grid-cols-3 gap-6">
            {categoriesData.map((category) => (
              <div
                key={category.name}
                onClick={() =>
                  toggleCategory(category.name)
                }
                className={`
                  cursor-pointer
                  rounded-2xl
                  p-2
                  h-[180px]
                  transition-all
                  duration-300
                  ${category.color}
                  ${
                    selected.includes(category.name)
                      ? "ring-4 ring-green-400"
                      : ""
                  }
                `}
              >
                <h3 className="text-xl font-bold mb-2">
                  {category.name}
                </h3>

                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-[120px] object-cover rounded-lg"
                />
              </div>
            ))}
          </div>

          {/* BIG SPACE BELOW GRID */}
          <div className="h-20"></div>

          {/* BUTTON */}
          <div className="flex justify-end">
            <button
              onClick={handleNext}
              className="
                bg-green-600
                hover:bg-green-700
                px-8
                py-3
                rounded-full
                text-lg
                font-semibold
              "
            >
              Next Page
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Categories;