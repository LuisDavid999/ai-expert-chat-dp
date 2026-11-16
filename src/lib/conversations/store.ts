
export type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export type Conversation = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
};

const globalStore = globalThis as typeof globalThis & {
  conversationsStore?: Conversation[];
};

export const conversations =
  globalStore.conversationsStore ??
  (globalStore.conversationsStore = []);
