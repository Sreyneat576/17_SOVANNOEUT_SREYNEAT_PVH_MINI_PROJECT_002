const loginService = async (request) => {
  const user = {
    email: request.email,
    password: request.password,
  };
  const response = await fetch(
    `https://homework-api.noevchanmakara.site/api/v1/auths/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    },
  );
  const loggedInUser = await response.json();
  if (!response.ok || loggedInUser.error || loggedInUser.success === false) {
    throw new Error("Invalid email or password.");
  }
  return loggedInUser;
};

export { loginService };
