
export type AIMessage = {
  role: "user" | "assistant";
  content: string;
};

export interface AIProvider {
  generateResponse(
    message: string,
    history?: AIMessage[]
  ): Promise<string>;
}
