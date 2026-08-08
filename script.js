// Get posts from localStorage
let posts = JSON.parse(localStorage.getItem("blogPosts")) || [];

let editingId = null;


// Get HTML elements
const form = document.getElementById("postForm");

const titleInput = document.getElementById("title");

const contentInput = document.getElementById("content");

const postsContainer =
    document.getElementById("postsContainer");

const searchInput =
    document.getElementById("search");

const message =
    document.getElementById("message");

const formTitle =
    document.getElementById("formTitle");

const submitBtn =
    document.getElementById("submitBtn");

const cancelBtn =
    document.getElementById("cancelBtn");


// Display posts when page loads
displayPosts();


// Submit Form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();

    const content = contentInput.value.trim();


    // Validation
    if (title === "" || content === "") {

        showMessage(
            "Please enter both a title and content.",
            "error"
        );

        return;
    }


    // Update existing post
    if (editingId !== null) {

        const post = posts.find(
            post => post.id === editingId
        );


        if (post) {

            post.title = title;

            post.content = content;

            post.date = new Date().toLocaleString();
        }


        showMessage(
            "Post updated successfully!",
            "success"
        );


        cancelEdit();

    }

    // Create new post
    else {

        const newPost = {

            id: Date.now(),

            title: title,

            content: content,

            date: new Date().toLocaleString()
        };


        posts.unshift(newPost);


        showMessage(
            "Post published successfully!",
            "success"
        );


        form.reset();
    }


    savePosts();

    displayPosts();
});


// Display Posts
function displayPosts() {

    const searchText =
        searchInput.value.toLowerCase().trim();


    const filteredPosts = posts.filter(post =>

        post.title
            .toLowerCase()
            .includes(searchText)

        ||

        post.content
            .toLowerCase()
            .includes(searchText)
    );


    postsContainer.innerHTML = "";


    // No posts
    if (filteredPosts.length === 0) {

        postsContainer.innerHTML = `
            <div class="empty">

                <h3>No blog posts found</h3>

                <p>
                    Create your first blog post above!
                </p>

            </div>
        `;

        return;
    }


    // Display each post
    filteredPosts.forEach(post => {

        const postElement =
            document.createElement("article");


        postElement.className = "post";


        postElement.innerHTML = `

            <h3>
                ${escapeHTML(post.title)}
            </h3>

            <div class="post-date">
                Published: ${post.date}
            </div>

            <div class="post-content">
                ${escapeHTML(post.content)}
            </div>

            <div class="post-actions">

                <button
                    class="edit-btn"
                    onclick="editPost(${post.id})"
                >
                    ✏️ Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deletePost(${post.id})"
                >
                    🗑️ Delete
                </button>

            </div>
        `;


        postsContainer.appendChild(postElement);
    });
}


// Search Posts
searchInput.addEventListener(
    "input",
    displayPosts
);


// Edit Post
function editPost(id) {

    const post = posts.find(
        post => post.id === id
    );


    if (!post) {
        return;
    }


    editingId = id;


    titleInput.value = post.title;

    contentInput.value = post.content;


    formTitle.textContent = "Edit Post";

    submitBtn.textContent = "Update Post";

    cancelBtn.style.display = "block";


    window.scrollTo({

        top: 0,

        behavior: "smooth"
    });
}


// Cancel Edit
function cancelEdit() {

    editingId = null;


    form.reset();


    formTitle.textContent = "Create Post";

    submitBtn.textContent = "Publish Post";

    cancelBtn.style.display = "none";
}


// Cancel button
cancelBtn.addEventListener(
    "click",
    cancelEdit
);


// Delete Post
function deletePost(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this post?"
    );


    if (!confirmation) {
        return;
    }


    posts = posts.filter(
        post => post.id !== id
    );


    savePosts();

    displayPosts();


    showMessage(
        "Post deleted successfully!",
        "success"
    );
}


// Save posts
function savePosts() {

    localStorage.setItem(
        "blogPosts",
        JSON.stringify(posts)
    );
}


// Show message
function showMessage(text, type) {

    message.textContent = text;

    message.className =
        "message " + type;


    setTimeout(function() {

        message.className = "message";

    }, 3000);
}


// Prevent HTML injection
function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}