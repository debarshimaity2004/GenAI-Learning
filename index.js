import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({ apiKey:"AIzaSyAjMqu2DD4GFXgl-Kau3dhhDeOapw-dY1I"});

const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: [],
})

async function main(){
    const userProblem = readlineSync.question("Ask me anything-->");
    const response= await chat.sendMessage({
        message: userProblem,
    });
    console.log(response.text);
    main();
}

await main();