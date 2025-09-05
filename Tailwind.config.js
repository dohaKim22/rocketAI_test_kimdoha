module.exports = {
    content: [
      "./pages/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}"
    ],
    safelist: [
      "bg-black",
      "bg-red-600",
      "bg-blue-600",
      "bg-green-600",
      "text-white"
    ],
    theme: {
      extend: {
        colors: {
          customBg: "#fof3ec", // 여기에 원하는 색상 추가
        },
      },
    },
    plugins: [],
  };
  