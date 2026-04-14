export const getAllCategories = async (token) => {
  const response = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/categories",
    {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    console.log("Failed to fetch categories");
  }

  const data = await response.json();
  return data.payload || [];
};

export function filterProductsByEssentialsTab(list, tab) {
  if (tab === "All") return list;
  return list.filter((p) => p.categoryId === tab);
}
