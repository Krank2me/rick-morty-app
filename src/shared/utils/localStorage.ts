import { Comment } from '../types/character';

const FAVORITES_KEY = 'rickmorty_favorites';
const COMMENTS_KEY = 'rickmorty_comments';
const DELETED_KEY = 'rickmorty_deleted';

export const getFavorites = (): string[] => {
  const favorites = localStorage.getItem(FAVORITES_KEY);
  return favorites ? JSON.parse(favorites) : [];
};

export const saveFavorites = (favorites: string[]): void => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
};

export const toggleFavorite = (characterId: string): boolean => {
  const favorites = getFavorites();
  const index = favorites.indexOf(characterId);
  
  if (index > -1) {
    favorites.splice(index, 1);
    saveFavorites(favorites);
    return false;
  } else {
    favorites.push(characterId);
    saveFavorites(favorites);
    return true;
  }
};

export const isFavorite = (characterId: string): boolean => {
  const favorites = getFavorites();
  return favorites.includes(characterId);
};

export const getComments = (characterId: string): Comment[] => {
  const allComments = localStorage.getItem(COMMENTS_KEY);
  const commentsObj = allComments ? JSON.parse(allComments) : {};
  return commentsObj[characterId] || [];
};

export const addComment = (characterId: string, text: string): Comment => {
  const allComments = localStorage.getItem(COMMENTS_KEY);
  const commentsObj = allComments ? JSON.parse(allComments) : {};
  
  const newComment: Comment = {
    id: crypto.randomUUID(),
    text,
    timestamp: new Date().toISOString(),
  };
  
  if (!commentsObj[characterId]) {
    commentsObj[characterId] = [];
  }
  
  commentsObj[characterId].push(newComment);
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(commentsObj));
  
  return newComment;
};

export const getDeletedCharacters = (): string[] => {
  const deleted = localStorage.getItem(DELETED_KEY);
  return deleted ? JSON.parse(deleted) : [];
};

export const toggleDeleteCharacter = (characterId: string): boolean => {
  const deleted = getDeletedCharacters();
  const index = deleted.indexOf(characterId);
  
  if (index > -1) {
    deleted.splice(index, 1);
    localStorage.setItem(DELETED_KEY, JSON.stringify(deleted));
    return false;
  } else {
    deleted.push(characterId);
    localStorage.setItem(DELETED_KEY, JSON.stringify(deleted));
    return true;
  }
};

export const isDeleted = (characterId: string): boolean => {
  const deleted = getDeletedCharacters();
  return deleted.includes(characterId);
};
