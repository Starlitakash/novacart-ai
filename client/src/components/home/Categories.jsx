const categories = [
  "Electronics",
  "Fashion",
  "Books",
  "Home",
  "Sports",
  "Beauty",
];

const Categories = () => {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-8 text-3xl font-bold">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <div
              key={category}
              className="cursor-pointer rounded-lg border p-6 text-center hover:bg-gray-100"
            >
              {category}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;