import { create } from "zustand";
import type { ChatMessage } from "@/types";

interface AppState {
  chatMessages: Record<string, ChatMessage[]>;
  isChatLoading: boolean;
  addChatMessage: (borrowerId: string, message: ChatMessage) => void;
  setChatMessages: (borrowerId: string, messages: ChatMessage[]) => void;
  setChatLoading: (loading: boolean) => void;
  clearChat: (borrowerId: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  chatMessages: {},
  isChatLoading: false,

  addChatMessage: (borrowerId, message) =>
    set((state) => ({
      chatMessages: {
        ...state.chatMessages,
        [borrowerId]: [...(state.chatMessages[borrowerId] ?? []), message],
      },
    })),

  setChatMessages: (borrowerId, messages) =>
    set((state) => ({
      chatMessages: {
        ...state.chatMessages,
        [borrowerId]: messages,
      },
    })),

  setChatLoading: (loading) => set({ isChatLoading: loading }),

  clearChat: (borrowerId) =>
    set((state) => {
      const { [borrowerId]: _, ...rest } = state.chatMessages;
      return { chatMessages: rest };
    }),
}));
