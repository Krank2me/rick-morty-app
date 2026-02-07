import { useEffect, useState } from "react";
import { Comment } from "../../../shared/types/character";
import {
  addComment as addCommentStorage,
  getComments,
} from "../../../shared/utils/localStorage";

export const useComments = (characterId: string) => {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    setComments(getComments(characterId));
  }, [characterId]);

  const addComment = (text: string) => {
    addCommentStorage(characterId, text);
    setComments(getComments(characterId));
  };

  return { comments, addComment };
};
