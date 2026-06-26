function CategoryCard({
  title,
  selected,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`
      cursor-pointer
      rounded-xl
      p-5
      text-white
      font-bold
      transition-all
      duration-300
      hover:scale-105
      ${
        selected
          ? "bg-green-500"
          : "bg-purple-600"
      }
      `}
    >
      {title}
    </div>
  );
}

export default CategoryCard;