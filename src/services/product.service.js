export const getAllProducts = async (token) => {
  const response = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/products",
    {
      method: "GET",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  if (!response.ok) {
    console.log("Failed to fetch products");
  }
  const data = await response.json();
  return data.payload;
};

export const getProductById = async (token, id) => {
  const response = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/products/${id}`,
    {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const data = await response.json();
  return data.payload;
};

export const getProductsByCategory = async (token, categoryId) => {
  const response = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/categories/${categoryId}/products`,
    {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );
  const data = await response.json();
  return data.payload;
};

export const createProduct = async (token, request) => {
  const response = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/products",
    {
      method: "POST",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    },
  );
  const data = await response.json();
  return data.payload;
};

export const editProduct = async (token, id, request) => {
  const response = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/products/${id}`,
    {
      method: "PUT",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    },
  );
  const data = await response.json();
  return data.payload;
};

export const deleteProduct = async (token, id) => {
  const response = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/products/${id}`,
    {
      method: "DELETE",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
    },
  );
  const data = await response.json();
  return data.payload;
};

export const orderProduct = async (token, orderData) => {
  const response = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/orders",
    {
      method: "POST",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    },
  );

  const data = await response.json();
  return data.payload;
};

export const getOrderProduct = async (token) => {
  const response = await fetch(
    "https://homework-api.noevchanmakara.site/api/v1/orders",
    {
      method: "GET",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        "Content-Type": "application/json",
      },
    },
  );
  const data = await response.json();
  return data.payload;
};
