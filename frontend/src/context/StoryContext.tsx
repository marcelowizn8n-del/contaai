import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Character, Scenery } from '../constants/data';

interface StoryState {
  selectedCharacter: Character | null;
  selectedScenery: Scenery | null;
  act1Text: string;
  act2Text: string;
  act3Text: string;
}

interface StoryContextType extends StoryState {
  selectCharacter: (character: Character) => void;
  selectScenery: (scenery: Scenery) => void;
  setAct1Text: (text: string) => void;
  setAct2Text: (text: string) => void;
  setAct3Text: (text: string) => void;
  resetStory: () => void;
}

const initialState: StoryState = {
  selectedCharacter: null,
  selectedScenery: null,
  act1Text: '',
  act2Text: '',
  act3Text: '',
};

const StoryContext = createContext<StoryContextType | undefined>(undefined);

export function StoryProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoryState>(initialState);

  const selectCharacter = (character: Character) => {
    setState((prev) => ({ ...prev, selectedCharacter: character }));
  };

  const selectScenery = (scenery: Scenery) => {
    setState((prev) => ({ ...prev, selectedScenery: scenery }));
  };

  const setAct1Text = (text: string) => {
    setState((prev) => ({ ...prev, act1Text: text }));
  };

  const setAct2Text = (text: string) => {
    setState((prev) => ({ ...prev, act2Text: text }));
  };

  const setAct3Text = (text: string) => {
    setState((prev) => ({ ...prev, act3Text: text }));
  };

  const resetStory = () => {
    setState(initialState);
  };

  return (
    <StoryContext.Provider
      value={{
        ...state,
        selectCharacter,
        selectScenery,
        setAct1Text,
        setAct2Text,
        setAct3Text,
        resetStory,
      }}
    >
      {children}
    </StoryContext.Provider>
  );
}

export function useStory() {
  const context = useContext(StoryContext);
  if (!context) {
    throw new Error('useStory must be used within a StoryProvider');
  }
  return context;
}
