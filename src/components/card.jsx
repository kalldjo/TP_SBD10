const data = [
  {
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas",
    image: "https://picsum.photos/500"
  },
  {
    id: 2,
    title: "qui est esse",
    body: "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores",
    image: "https://picsum.photos/500"
  },
  {
    id: 3,
    title: "ea molestias quasi exercitationem repellat",
    body: "et iusto sed quo iure voluptatem occaecati omnis eligendi aut",
    image: "https://picsum.photos/500"
  },
  {
    id: 4,
    title: "eum et est occaecati",
    body: "ullam et saepe reiciendis voluptatem adipisci sit amet",
    image: "https://picsum.photos/500"
  },
  {
    id: 5,
    title: "nesciunt quas odio",
    body: "repudiandae veniam quaerat sunt sed alias aut fugiat sit autem",
    image: "https://picsum.photos/500"
  }
];

const Card = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      
      {/* TITLE */}
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Card Component
      </h2>

      {/* GARIS */}
      <div className="w-full h-[2px] bg-gray-300 mb-8"></div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-8">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={item.image}
              className="w-full h-44 object-cover"
            />

            <div className="p-5">
              <h3 className="font-bold text-lg mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;