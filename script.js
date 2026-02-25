function createPost() {
    // 1. Get the text from the box
    const text = document.getElementById('postInput').value;

    // 2. Check if the box is empty
    if (text.trim() === "") {
        alert("Please write something first!");
        return;
    }

    // 3. Find the feed area
    const feed = document.getElementById('feed');

    // 4. Create the new post element
    const newPost = document.createElement('div');
    newPost.className = 'post';
    newPost.innerHTML = `
        <h3>User</h3>
        <p>${text}</p>
        <small>Posted just now</small>
    `;

    // 5. Add it to the top of the feed
    feed.prepend(newPost);

    // 6. Clear the input box
    document.getElementById('postInput').value = "";
}