import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import "./Home.css";
import Modal from "./Modal";
import AddNoteForm from "../../components/forms/AddNoteForm";
import Navbar from "../../components/Navbar/Navbar";
import NoteCard from "../../components/Cards/NoteCard";

const Home = () => {
  const navigate = useNavigate();

  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "cours react",
      date: "30 juillet 2025",
      content: "réviser les hooks , useState,useEffect,props et composants",
      tags: ["react", "developpement"],
      isPinned: true,
    },
    {
      id: 2,
      title: "tp",
      date: "29 juillet 2025",
      content: "faire les tp avec Nmap,Metaploit et wireshake",
      tags: ["sécurité", "tp"],
      isPinned: false,
    },
    {
      id: 3,
      title: "activité sportive",
      date: "1 août 2025",
      content: "abonnement dans une salle de sport",
      tags: ["pilate"],
      isPinned: true,
    },
    {
      id: 4,
      title: "rendez-vous",
      content: "rendez-vous chez un médecin",
      tags: ["santé"],
      isPinned: false,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    }
  }, [navigate]);



  const handleDelete = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const handleEdit = (id) => {
    const noteToEdit = notes.find(note => note.id === id);
    setOpenAddEditModal({
      isShown: true,
      type: "edit",
      data: noteToEdit,
    });
  };

  const handlePin = (id) => {
    setNotes(
      notes.map(note =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      )
    );
  };

  const handleAddNote = (newNote) => {
    setNotes([newNote, ...notes]);
    setOpenAddEditModal({ isShown: false, type: "add", data: null }); // fermer le formulaire après ajout
  };

  const filterNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="home-container">
        <h1 className="home-title">Bienvenue dans la page home</h1>


        <button
          className="add-note-button"
          onClick={() =>
            setOpenAddEditModal({ isShown: true, type: "add", data: null })
          }
        >
          Ajouter une note
        </button>

        {openAddEditModal.isShown && (
          <AddNoteForm
            onAddNote={handleAddNote}
            mode={openAddEditModal.type}
            note={openAddEditModal.data}
            onClose={() =>
              setOpenAddEditModal({ isShown: false, type: "add", data: null })
            }
          />
        )}

        <div className="notes-list">
          {filterNotes.length > 0 ? (
            filterNotes.map(note => (
              <NoteCard
                key={note.id}
                title={note.title}
                date={note.date}
                content={note.content}
                tags={note.tags}
                isPinned={note.isPinned}
                onEdit={() => handleEdit(note.id)}
                onDelete={() => handleDelete(note.id)}
                onPinNote={() => handlePin(note.id)}
              />
            ))
          ) : (
            <p>Aucune note trouvée</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
