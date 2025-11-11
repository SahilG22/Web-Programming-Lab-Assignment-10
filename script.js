let mov = [];

const input = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const count = document.getElementById("count");
const clearBtn = document.getElementById("clearBtn");

function fun() {
  list.innerHTML = "";

  mov.forEach((movie, i) => {
    const li = document.createElement("li");
    li.textContent = movie;
    const remBtn = document.createElement("button");
    remBtn.innerHTML = "Delete";
    const br = document.createElement("br");
    remBtn.addEventListener("click", () => {
      mov.splice(i, 1);
      fun();
    });

    list.appendChild(li);
    list.appendChild(remBtn);
    list.appendChild(br);
  });

  count.textContent = `Total Movies: ${mov.length}`;
}

addBtn.addEventListener("click", () => {
  const movieName = input.value.trim();

  if (movieName === "") {
    alert("Please enter a movie name!");
    return;
  }

  mov.push(movieName);
  input.value = "";
  fun();
});

clearBtn.addEventListener("click", () => {
  if (mov.length === 0) return;
  mov = [];
  fun();
});

fun();
