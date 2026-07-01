const btn = document.getElementById("search-btn");
btn.addEventListener("click", () => {
    const input = document.getElementById("username").value;
    fetch(`https://api.github.com/users/${input}`).then(response => response.json())
        .then(data => {
            console.log(data);
            document.getElementById("name").innerHTML = data.name;
            document.getElementById("user-id").innerHTML = data.id;
            document.getElementById("bio").innerHTML = data.bio;
            document.getElementById("followers").innerHTML = data.followers;
            document.getElementById("following").innerHTML = data.following;
            document.getElementById("company").innerHTML = data.company;
            document.getElementById("joined").innerHTML = data.created_at;
            document.getElementById("repos").innerHTML = data.public_repos;
            document.getElementById("location").innerHTML = data.location;
            document.getElementById("avatar").src = data.avatar_url;


        })
        .catch(error => {
            console.log(error);
        })
})