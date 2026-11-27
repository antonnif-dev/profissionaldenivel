'use client';
import {useLocalRecords} from '../evolution/local';
import {validProgress,validNote,validFavorite,type LessonProgress,type LessonNote,type Favorite} from './model';
export const useLearningProgress=()=>useLocalRecords<LessonProgress>('learning_progress',validProgress);
export const useLearningNotes=()=>useLocalRecords<LessonNote>('learning_notes',validNote);
export const useFavorites=()=>useLocalRecords<Favorite>('favorites',validFavorite);
