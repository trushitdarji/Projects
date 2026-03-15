import { ChatGoogle } from "@langchain/google";

const model = new ChatGoogle({
  model: "gemini-2.5-flash",
  apiKey: process.env.GEMINI_API_KEY,
});

export async function testAi() {
  model.invoke("what is the ai explain in 50 word").then((response) => {
    console.log(response.text);
  });
}
