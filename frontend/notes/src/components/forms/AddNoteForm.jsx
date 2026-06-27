import React, { useState } from "react";

const AddNoteForm = ({ onAddNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const[tags,setTags] = useState("");

  const[error,setError] = useState(null);

  


  const handleSubmit = (e) => {
    e.preventDefault();

    if(!title.trim()){
      setError("veuillez entrez le titre");
      return;
    }

    if(!content.trim()){
      setError("veuillez entrez le contenu ");
      return;
    }
    setError(null);

    const newNote = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString(),
      tags: [],
      isPinned: false,
    };

    onAddNote(newNote);
    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        placeholder="Contenu"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
      type="text"
      placeholder="tags"
      value={tags}
      onChange={(e)=>setTags(e.target.value)}
      style={{ marginRight:"10px"}}
/>

      <button type="submit">Ajouter</button>
      {error && <p style={{ color:"red",marginTop:"10px"}}>{error}</p>}
    </form>
  );
};

export default AddNoteForm;
