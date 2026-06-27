import React from "react";
import { MdOutlinePushPin,MdEdit,MdDelete } from "react-icons/md";



const iconStyle ={
    cursor:"pointer",
    borderRadius:"50%",
    padding:"6px",
    marginRight:"10px",
    backgroundColor:"#eee",
    fontSize :"18px",
     display:"inline-flex",
     alignItems:"center",
     justifyContent:"center",
     transition:"background-color 0.3s",
};
const NoteCard = ({ title, date, content, tags, isPinned, onEdit, onDelete, onPinNote }) => {
    return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h6>{title}</h6>
        <span style={{ fontSize: "12px", color: "gray" }}>{date}</span>
        <MdOutlinePushPin 
        style={{ cursor: "pointer", color: isPinned ? "gold" : "gray" }} 
        onClick={onPinNote} 
        />
        </div>
        <p>{content}</p>
        {tags && tags.length > 0 && (
        <div>
            {tags.map((tag, index) => (
            <span key={index} style={{ marginRight: "5px", fontSize: "12px", backgroundColor: "#eee", padding: "2px 5px", borderRadius: "4px" }}>
                {tag}
            </span>
        ))}
        </div>
    )}
    <div style={{ marginTop: "10px" }}>
        <MdEdit onClick={onEdit} style={{ ...iconStyle,backgroundColor:"#d0e8ff" }}>Modifier</MdEdit>
        <MdDelete onClick={onDelete} style={{ ...iconStyle,backgroundcolor:"#d0e8ff"}}>Supprimer </MdDelete>
        </div>
    </div>
    );
};

export default NoteCard;
