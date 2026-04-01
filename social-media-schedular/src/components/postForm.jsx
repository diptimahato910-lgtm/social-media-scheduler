import { useState } from "react";

function PostForm({ onAddPost }) {
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!content || !platform || !date) {
      alert("Please fill all fields");
      return;
    }

    const newPost = {
      id: Date.now(),
      content,
      platform,
      date,
      image,
    };

    onAddPost(newPost);

    setContent("");
    setPlatform("");
    setDate("");
    setImage("");
  }

  return (
    <div className="card">
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <label>Post Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your post..."
        />

        <label>Platform</label>
        <div className="platforms">
  <button
    type="button"
    className={`platform twitter ${platform === "Twitter" ? "active" : ""}`}
    onClick={() => setPlatform("Twitter")}
  >
    Twitter
  </button>

  <button
    type="button"
    className={`platform facebook ${platform === "Facebook" ? "active" : ""}`}
    onClick={() => setPlatform("Facebook")}
  >
    Facebook
  </button>

  <button
    type="button"
    className={`platform instagram ${platform === "Instagram" ? "active" : ""}`}
    onClick={() => setPlatform("Instagram")}
  >
    Instagram
  </button>

  <button
    type="button"
    className={`platform linkedin ${platform === "LinkedIn" ? "active" : ""}`}
    onClick={() => setPlatform("LinkedIn")}
  >
    LinkedIn
  </button>
</div>


        <label>Upload Image</label>
        <input type="file" accept="image/*" onChange={handleImageUpload} />

        {image && <img src={image} className="image-preview" />}

        <label>Schedule Date</label>
        <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />

        <button className="submit-btn">Schedule Post</button>
      </form>
    </div>
  );
}

export default PostForm;
