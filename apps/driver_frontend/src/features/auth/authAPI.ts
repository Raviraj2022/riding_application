export async function signup(data: any) {
  const res = await fetch("http://localhost:8080/api/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return res.json();
}

export async function signin(data: any) {
  const res = await fetch("http://localhost:8080/api/signin-user", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
// console.log(res.json())
  return res.json();
}