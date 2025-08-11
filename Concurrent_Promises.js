// const todos = async  () => {
//   const data = await fetch("https://jsonplaceholder.typicode.com/todos");

//   const todoData = await data.json();
//   console.log(todoData);
// //   return todoData;
// };

// todos()


//All()-----------------------------------------------------------------------------------------
function getCustomerDetails() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("👤 Customer: Sabari Raj"), 1000);
  });
}

function getBookingHistory() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("📖 Bookings: Water wash, Oil change"), 2000);
  });
}

function getServicePackages() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("📦 Packages: Complete Care, Premium Care"), 1500);
  });
}

Promise.all([getCustomerDetails(), getBookingHistory(), getServicePackages()])
  .then(([customer, bookings, packages]) => {
    console.log("✅ All data loaded:");
    console.log(customer);
    console.log(bookings);
    console.log(packages);
  })
  .catch((error) => {
    console.error("❌ Error loading data:", error);
  });

async function allSettled() {
  const result = await Promise.allSettled([
    fetch("https://jsonplaceholder.typicode.com/todo00s/1"),
    fetch("https://jsonplaceholder.typicode.com/toodo"),
  ]);

  result.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log("API One",result.value);
    } else {
      console.warn("Failed");
    }
  });
}

allSettled();
