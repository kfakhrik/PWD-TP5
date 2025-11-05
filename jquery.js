$("#tambah").click(function() {
  $("#list").append("<p>Item tos di tambihan</p>");
});

$("#hapus").click(function() {
  $("#list p:last").remove();
});

$("#ambilData").click(function() {
  $.ajax({
    url: "https://jsonplaceholder.typicode.com/posts/1",
    method: "GET",
    success: function(response) {
      $("#data").html("<h3>Data dari AJAX:</h3><p><b>Judul:</b> " + response.title + "</p><p>" + response.body + "</p>");
    },
    error: function() {
      $("#data").html("<p>EUH GAGAL</p>");
    }
  });
});