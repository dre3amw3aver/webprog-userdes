import { useState } from "react";
import { X } from "lucide-react";

export default function SubmitWorkModal({ isOpen, onClose, onAddWork }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Dark Academia");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      setError("Please fill in both the artwork title and creator name.");
      return;
    }