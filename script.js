
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully!");
    this.reset();
});


document.getElementById("commentForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("name").value;
    let comment = document.getElementById("commentText").value;

    let commentDiv = document.createElement("div");
    commentDiv.classList.add("comment");
    commentDiv.innerHTML = `<strong>${name}:</strong> <p>${comment}</p>`;

    document.getElementById("commentsList").appendChild(commentDiv);

    this.reset();
});