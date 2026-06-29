let posts = JSON.parse(localStorage.getItem("posts")) || [];

displayPosts();

// Create Blog
function addPost() {

    let title = document.getElementById("title").value.trim();
    let content = document.getElementById("content").value.trim();

    if (title == "" || content == "") {
        alert("Please enter blog title and content.");
        return;
    }

    posts.unshift({
        title: title,
        content: content,
        comments: []
    });

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    savePosts();
}

// Display Blogs
function displayPosts() {

    let container = document.getElementById("posts");
    container.innerHTML = "";

    posts.forEach((post, index) => {

        let html = `
        <div class="post">

            <h3>${post.title}</h3>

            <p>${post.content}</p>

            <div class="actions">

                <button onclick="editPost(${index})">
                    Edit
                </button>

                <button onclick="deletePost(${index})">
                    Delete
                </button>

            </div>

            <h4>Comments</h4>

            <div id="comments${index}">
                ${showComments(post.comments,index)}
            </div>

            <div class="comment-box">

                <input
                type="text"
                id="comment${index}"
                placeholder="Write a comment">

                <button onclick="addComment(${index})">
                    Comment
                </button>

            </div>

        </div>
        `;

        container.innerHTML += html;

    });

}

// Show Comments
function showComments(comments,index){

    let data="";

    comments.forEach((c,i)=>{

        data += `
        <div class="comment">

            ${c}

            <button onclick="deleteComment(${index},${i})">
                Delete
            </button>

        </div>
        `;

    });

    return data;

}

// Add Comment
function addComment(index){

    let input=document.getElementById("comment"+index);

    if(input.value.trim()=="") return;

    posts[index].comments.push(input.value);

    input.value="";

    savePosts();

}

// Delete Comment
function deleteComment(postIndex,commentIndex){

    posts[postIndex].comments.splice(commentIndex,1);

    savePosts();

}

// Edit Blog
function editPost(index){

    let newTitle=prompt("Edit Title",posts[index].title);

    if(newTitle==null) return;

    let newContent=prompt("Edit Content",posts[index].content);

    if(newContent==null) return;

    posts[index].title=newTitle;
    posts[index].content=newContent;

    savePosts();

}

// Delete Blog
function deletePost(index){

    if(confirm("Delete this blog?")){

        posts.splice(index,1);

        savePosts();

    }

}

// Save
function savePosts(){

    localStorage.setItem("posts",JSON.stringify(posts));

    displayPosts();

}