// Mock data for books
export const initialBooks = [
  {
    id: 1,
    title: "Think and Grow Rich",
    description: "",
    imageUrl: "",
  },
  {
    id: 2,
    title: "Atomic Habits",
    description:
      "The core idea is that tiny improvements, when compounded over time, lead to remarkable results.",
    imageUrl:
      "https://images-na.ssl-images-amazon.com/images/I/818PnYus11L._AC_UL600_SR600,600_.jpg",
  },
  {
    id: 3,
    title: "Thinking, Fast and Slow",
    description:
      "Describes two systems that drive human thought: System 1 is fast, intuitive, and emotional, while System 2 is slow, deliberate, and logical.",
    imageUrl:
      "https://dansilvestre.com/wp-content/uploads/2021/04/71HXn7NT7DL-207x300.jpg",
  },
  {
    id: 4,
    title: "The Definitive Book of Body Language",
    description:
      "A guide to nonverbal communication, teaching readers how to understand and interpret body language to improve interactions",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRz0_MWIE3cvwj-b_KOpjLrogEp5_S0GRIpLwC83GM2c1gwhzvd5wqqulRFDz8t9A_0jx13Y0gvVzDew6IJCA-dIUyE2R_ggxziLBv_ZAMYuKeli5LVsOWANSp8q6c1bIAurXWukg&usqp=CAc",
  },
];

// Function to generate new book with unique ID
export const createNewBook = (existingBooks) => {
  const maxId = existingBooks.reduce((max, book) => Math.max(max, book.id), 0);
  return {
    id: maxId + 1,
    title: `New Book ${maxId + 1}`,
    description: "New book description",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/b/b6/Gutenberg_Bible%2C_Lenox_Copy%2C_New_York_Public_Library%2C_2009._Pic_01.jpg",
  };
};
