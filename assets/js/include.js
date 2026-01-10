function loadHTML(id, file) {
  fetch(file)
    .then(function (response) {
      return response.text();
    })
    .then(function (data) {
      document.getElementById(id).innerHTML = data;
    })
    .catch(function (error) {
      console.error("Error loading " + file, error);
    })
}
