import { useState } from "react";
import { getComments, addComment as addCommentToStorage } from "../../../shared/utils/localStorage";

export const useCharacterComments = () => {
  const [newComment, setNewComment] = useState("");

  const getCharacterComments = (characterId: string) => {
    return getComments(characterId);
  };

  const addComment = (characterId: string, text: string) => {
    if (!text.trim()) return;
    addCommentToStorage(characterId, text.trim());
    setNewComment("");
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  return {
    newComment,
    setNewComment,
    getCharacterComments,
    addComment,
    formatDate,
  };
};
