// Question #8: Fetching User List from Server

// เริ่มเขียนโค้ดตรงนี้
/*async function jsonplaceholder() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();

    const name = data.map((user) => user.name);
    console.log(name);
  } catch (error) {
    console.log(error);
  }
} 

jsonplaceholder();*/

const response = fetch("https://jsonplaceholder.typicode.com/users");

response
  .then((res) => res.json())
  .then((data) => {
    const name = data.map((user) => user.name);
    console.log(name);
  })
  .catch((error) => {
    console.log(error);
  });
