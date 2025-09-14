const fashionItems = [
  {
    name: "Trendy T Shirts",
    image: "https://m.media-amazon.com/images/I/51JgTpDG00L._AC_SL1500_.jpg",
    description: "Elegant casual dress pair with jeans.",
  },
  {
    name: "Leather Jacket",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr1716akCA-lSNMpyA_lwwulNMwQwXNdehtg&s",
    description: "Classic black jacket to elevate your style.",
  },
  {
    name: "Denim Jeans",
    image:
      "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1725966879-mango-wide-leg-jeans-66e02a10419f1.jpg?crop=1.00xw:0.895xh;0,0.0887xh&resize=980:*",
    description: "Comfortable jeans with a modern fit.",
  },
];

const container = document.getElementById("container");
const orderMessage = document.getElementById("order-message");

fashionItems.forEach((item) => {
  const div = document.createElement("div");
  div.className = "fashion-item";

  div.innerHTML = `
    <img src="${item.image}" alt="${item.name}" />
    <h3>${item.name}</h3>
    <p>${item.description}</p>
    <button class="add-btn">Order</button>
  `;

  div.querySelector(".add-btn").addEventListener("click", () => {
    orderMessage.textContent = `Order Success! You added: ${item.name}`;
  });

  container.appendChild(div);
});
