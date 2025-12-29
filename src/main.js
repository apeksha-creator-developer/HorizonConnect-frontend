document.getElementById("horizonConnect").addEventListener("click", () => {
  fetch("http://localhost:9090/users/test")
    .then(response => response.text())
    .then(data => {
      alert(data);
    })
    .catch(error => {
      console.error(error);
      alert("Error connecting to backend");
    });
});
